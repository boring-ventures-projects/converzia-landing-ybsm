import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Separar vendor libraries en chunks separados
          'react-vendor': ['react', 'react-dom'],
          'framer-motion': ['framer-motion'],
          'lucide-icons': ['lucide-react'],
        },
        // Optimizar nombres de chunks
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
    // Optimizaciones de build para SiteGround
    minify: 'esbuild',
    // Aumentar el límite de advertencia de chunk size
    chunkSizeWarningLimit: 1000,
    // Optimizaciones de CSS
    cssCodeSplit: true,
    // Tree shaking más agresivo
    target: 'esnext',
    // Configuración específica para SiteGround
    outDir: 'dist',
    assetsDir: 'assets',
    // Deshabilitar sourcemaps en producción para SiteGround
    sourcemap: false,
    // Optimizar para mejor rendimiento
    reportCompressedSize: false,
  },
  // Optimizaciones de desarrollo
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion'],
  },
  // Configuración de servidor de desarrollo
  server: {
    port: 3000,
    open: true,
  },
  // Configuración de preview
  preview: {
    port: 4173,
    open: true,
  },
})
