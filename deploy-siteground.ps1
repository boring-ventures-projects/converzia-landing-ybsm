# Script de deploy para SiteGround - PowerShell
# Ejecutar con: .\deploy-siteground.ps1

Write-Host "🚀 Iniciando deploy para SiteGround..." -ForegroundColor Green
Write-Host ""

# Función para ejecutar comandos
function Invoke-Command {
    param(
        [string]$Command,
        [string]$Description
    )
    
    Write-Host "📦 $Description..." -ForegroundColor Yellow
    try {
        Invoke-Expression $Command
        Write-Host "✅ $Description completado" -ForegroundColor Green
        Write-Host ""
    }
    catch {
        Write-Host "❌ Error en $Description`: $($_.Exception.Message)" -ForegroundColor Red
        exit 1
    }
}

try {
    # 1. Limpiar build anterior
    Invoke-Command "npm run clean" "Limpiando build anterior"

    # 2. Instalar dependencias
    Invoke-Command "npm install" "Instalando dependencias"

    # 3. Build optimizado para SiteGround
    Invoke-Command "npm run build:siteground" "Construyendo proyecto para SiteGround"

    # 4. Verificar que el build se completó correctamente
    if (-not (Test-Path "dist")) {
        throw "El directorio dist no se creó correctamente"
    }

    # 5. Verificar archivos críticos
    $criticalFiles = @("index.html", ".htaccess")
    foreach ($file in $criticalFiles) {
        $filePath = Join-Path "dist" $file
        if (-not (Test-Path $filePath)) {
            throw "Archivo crítico no encontrado: $file"
        }
    }

    # 6. Mostrar información del build
    Write-Host "📊 Información del build:" -ForegroundColor Cyan
    $distFiles = Get-ChildItem -Path "dist" -Recurse -File
    Write-Host "   - Total de archivos: $($distFiles.Count)" -ForegroundColor White
    
    # Calcular tamaño del directorio
    $totalSize = ($distFiles | Measure-Object -Property Length -Sum).Sum
    $sizeInMB = [math]::Round($totalSize / 1MB, 2)
    Write-Host "   - Tamaño total: $sizeInMB MB" -ForegroundColor White

    Write-Host ""
    Write-Host "✅ Build completado exitosamente para SiteGround!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📋 Próximos pasos:" -ForegroundColor Cyan
    Write-Host "   1. Accede a tu panel de SiteGround" -ForegroundColor White
    Write-Host "   2. Ve a File Manager" -ForegroundColor White
    Write-Host "   3. Navega a public_html (o tu dominio específico)" -ForegroundColor White
    Write-Host "   4. Sube todos los archivos de la carpeta dist/" -ForegroundColor White
    Write-Host "   5. Asegúrate de que .htaccess esté en la raíz" -ForegroundColor White
    Write-Host ""
    Write-Host "💡 Tip: Puedes usar el comando 'npm run build:siteground' para futuros deploys" -ForegroundColor Yellow

    # Abrir carpeta dist en el explorador
    Write-Host ""
    $openFolder = Read-Host "¿Quieres abrir la carpeta dist en el explorador? (y/n)"
    if ($openFolder -eq "y" -or $openFolder -eq "Y") {
        Invoke-Item "dist"
    }

}
catch {
    Write-Host ""
    Write-Host "❌ Error durante el deploy: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
