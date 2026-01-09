#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Iniciando deploy para SiteGround...\n');

// Función para ejecutar comandos
function runCommand(command, description) {
  console.log(`📦 ${description}...`);
  try {
    execSync(command, { stdio: 'inherit' });
    console.log(`✅ ${description} completado\n`);
  } catch (error) {
    console.error(`❌ Error en ${description}:`, error.message);
    process.exit(1);
  }
}

// Función para verificar si existe un archivo
function fileExists(filePath) {
  return fs.existsSync(filePath);
}

// Función para crear directorio si no existe
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

try {
  // 1. Limpiar build anterior
  runCommand('npm run clean', 'Limpiando build anterior');

  // 2. Instalar dependencias
  runCommand('npm install', 'Instalando dependencias');

  // 3. Build optimizado para SiteGround
  runCommand('npm run build:siteground', 'Construyendo proyecto para SiteGround');

  // 4. Verificar que el build se completó correctamente
  const distPath = path.join(process.cwd(), 'dist');
  if (!fileExists(distPath)) {
    throw new Error('El directorio dist no se creó correctamente');
  }

  // 5. Verificar archivos críticos
  const criticalFiles = ['index.html', '.htaccess'];
  for (const file of criticalFiles) {
    const filePath = path.join(distPath, file);
    if (!fileExists(filePath)) {
      throw new Error(`Archivo crítico no encontrado: ${file}`);
    }
  }

  // 6. Mostrar información del build
  console.log('📊 Información del build:');
  const distFiles = fs.readdirSync(distPath, { recursive: true });
  console.log(`   - Total de archivos: ${distFiles.length}`);
  
  // Mostrar tamaño del directorio
  const getDirSize = (dirPath) => {
    let size = 0;
    const files = fs.readdirSync(dirPath, { recursive: true });
    for (const file of files) {
      const filePath = path.join(dirPath, file);
      if (fs.statSync(filePath).isFile()) {
        size += fs.statSync(filePath).size;
      }
    }
    return size;
  };
  
  const totalSize = getDirSize(distPath);
  console.log(`   - Tamaño total: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);

  console.log('\n✅ Build completado exitosamente para SiteGround!');
  console.log('\n📋 Próximos pasos:');
  console.log('   1. Accede a tu panel de SiteGround');
  console.log('   2. Ve a File Manager');
  console.log('   3. Navega a public_html (o tu dominio específico)');
  console.log('   4. Sube todos los archivos de la carpeta dist/');
  console.log('   5. Asegúrate de que .htaccess esté en la raíz');
  console.log('\n💡 Tip: Puedes usar el comando "npm run build:siteground" para futuros deploys');

} catch (error) {
  console.error('\n❌ Error durante el deploy:', error.message);
  process.exit(1);
}
