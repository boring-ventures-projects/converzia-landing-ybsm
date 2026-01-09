# 🚀 Deploy de Converzia Launchpad

## 📋 Requisitos Previos
- Node.js 18+ 
- npm o yarn

## 🛠️ Instalación y Build

### 1. Instalar Dependencias
```bash
npm install
# o
yarn install
```

### 2. Build de Producción
```bash
npm run build
# o
yarn build
```

### 3. Preview del Build
```bash
npm run preview
# o
yarn preview
```

## 📁 Archivos de Deploy

El build generará una carpeta `dist/` con:
- `index.html` - Página principal
- `assets/js/` - JavaScript optimizado y chunked
- `assets/css/` - CSS optimizado
- `assets/` - Otros assets (imágenes, fuentes, etc.)

## 🌐 Opciones de Deploy

### Netlify
1. Conectar repositorio
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel
1. Conectar repositorio
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

### GitHub Pages
1. Configurar GitHub Actions
2. Deploy desde la rama `main`
3. Publish directory: `dist`

## ⚡ Optimizaciones Implementadas

- ✅ Tree shaking agresivo
- ✅ Code splitting automático
- ✅ Minificación con esbuild
- ✅ Chunking inteligente
- ✅ CSS optimizado
- ✅ Assets comprimidos
- ✅ Dependencias limpias

## 🔧 Configuración de Entorno

### Variables de Entorno (opcional)
```env
VITE_APP_TITLE=Converzia Launchpad
VITE_APP_VERSION=1.0.0
```

## 📊 Monitoreo de Performance

- Lighthouse score objetivo: 90+
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

## 🚨 Troubleshooting

### Build Fails
```bash
# Limpiar cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Assets no cargan
- Verificar rutas en `vite.config.ts`
- Revisar configuración de base path

### Performance baja
- Verificar chunking en build
- Revisar tamaño de bundles
- Optimizar imágenes y assets

## 📞 Soporte

Para problemas técnicos, revisar:
1. Logs de build
2. Console del navegador
3. Network tab en DevTools
4. Lighthouse audit
