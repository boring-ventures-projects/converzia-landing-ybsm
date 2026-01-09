# 🚀 Guía de Deploy en SiteGround

Esta guía te ayudará a hostear tu aplicación React en SiteGround de manera optimizada.

## 📋 Prerrequisitos

- Cuenta de SiteGround activa
- Acceso al panel de control de SiteGround
- Node.js instalado en tu máquina local
- Proyecto configurado correctamente

## 🛠️ Configuración del Proyecto

### Archivos Creados/Modificados

1. **`.htaccess`** - Configuración de Apache para SPA
2. **`vite.config.ts`** - Optimizado para SiteGround
3. **`package.json`** - Scripts de build específicos
4. **Scripts de deploy** - Automatización del proceso

### Scripts Disponibles

```bash
# Build optimizado para SiteGround
npm run build:siteground

# Deploy completo (PowerShell en Windows)
.\deploy-siteground.ps1

# Deploy completo (Node.js)
node deploy-siteground.js
```

## 🚀 Proceso de Deploy

### Opción 1: Deploy Automatizado (Recomendado)

1. **Ejecuta el script de deploy:**
   ```powershell
   # En Windows (PowerShell)
   .\deploy-siteground.ps1
   
   # O en cualquier sistema
   node deploy-siteground.js
   ```

2. **El script automáticamente:**
   - Limpia builds anteriores
   - Instala dependencias
   - Construye el proyecto optimizado
   - Copia el archivo .htaccess
   - Verifica que todo esté correcto

### Opción 2: Deploy Manual

1. **Construye el proyecto:**
   ```bash
   npm run build:siteground
   ```

2. **Verifica la carpeta `dist/`:**
   - Debe contener `index.html`
   - Debe contener `.htaccess`
   - Debe contener carpeta `assets/` con archivos JS/CSS

## 📤 Subida a SiteGround

### Método 1: File Manager (Recomendado para principiantes)

1. **Accede a tu panel de SiteGround**
2. **Ve a "File Manager"**
3. **Navega a `public_html`** (o tu dominio específico)
4. **Sube todos los archivos de la carpeta `dist/`**
5. **Asegúrate de que `.htaccess` esté en la raíz**

### Método 2: FTP/SFTP (Para usuarios avanzados)

1. **Configura tu cliente FTP con las credenciales de SiteGround**
2. **Conecta al servidor**
3. **Navega a `public_html`**
4. **Sube todos los archivos de `dist/`**

### Método 3: Git Deploy (Si tienes Git configurado)

1. **Configura Git en SiteGround** (si está disponible)
2. **Haz push de tu código**
3. **Configura el build automático**

## ⚙️ Configuración Adicional en SiteGround

### 1. Configurar Dominio

- Si usas un subdominio, asegúrate de que esté configurado correctamente
- Verifica que el DNS apunte a SiteGround

### 2. SSL/HTTPS

- SiteGround incluye SSL gratuito
- Actívalo en el panel de control
- Configura redirección HTTP → HTTPS

### 3. Optimizaciones de Rendimiento

- Activa la caché de SiteGround
- Configura compresión GZIP (ya incluida en .htaccess)
- Optimiza imágenes antes de subir

## 🔧 Solución de Problemas

### Error 404 en rutas

**Problema:** Las rutas de React no funcionan al recargar la página.

**Solución:** Verifica que el archivo `.htaccess` esté en la raíz y contenga:
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

### Archivos no se cargan

**Problema:** Los archivos CSS/JS no se cargan.

**Solución:** 
- Verifica que la carpeta `assets/` esté subida correctamente
- Revisa las rutas en el HTML generado
- Asegúrate de que no hay errores de permisos

### Error de permisos

**Problema:** Error 403 o archivos no accesibles.

**Solución:**
- Verifica permisos de archivos en File Manager
- Asegúrate de que `.htaccess` tenga permisos 644
- Los archivos deben tener permisos 644, directorios 755

## 📊 Optimizaciones Incluidas

### Build Optimizado
- Minificación de código
- Compresión de assets
- Code splitting para mejor caché
- Tree shaking para reducir tamaño

### Configuración de Servidor
- Caché de archivos estáticos (1 mes)
- Compresión GZIP
- Headers de seguridad
- Redirección SPA

### Monitoreo
- Scripts de verificación
- Información de tamaño de build
- Validación de archivos críticos

## 🔄 Deploy de Actualizaciones

Para futuras actualizaciones:

1. **Haz tus cambios en el código**
2. **Ejecuta el script de deploy:**
   ```bash
   npm run build:siteground
   ```
3. **Sube los archivos actualizados a SiteGround**
4. **Limpia la caché del navegador si es necesario**

## 📞 Soporte

Si encuentras problemas:

1. **Revisa los logs de SiteGround** en el panel de control
2. **Verifica la consola del navegador** para errores JavaScript
3. **Comprueba que todos los archivos estén subidos correctamente**
4. **Contacta al soporte de SiteGround** si el problema persiste

## ✅ Checklist de Deploy

- [ ] Proyecto construido correctamente (`npm run build:siteground`)
- [ ] Archivo `.htaccess` en la raíz
- [ ] Carpeta `assets/` con archivos CSS/JS
- [ ] Archivo `index.html` en la raíz
- [ ] Todos los archivos subidos a `public_html`
- [ ] SSL activado (opcional pero recomendado)
- [ ] Sitio accesible desde el navegador
- [ ] Rutas de React funcionando correctamente

¡Tu sitio debería estar funcionando perfectamente en SiteGround! 🎉
