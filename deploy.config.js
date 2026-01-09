// Configuración para deploy optimizado
export default {
  // Configuración de build
  build: {
    // Optimizaciones de Vite
    minify: 'esbuild',
    target: 'esnext',
    cssCodeSplit: true,
    
    // Configuración de Rollup
    rollupOptions: {
      output: {
        // Separar chunks para mejor caching
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'framer-motion': ['framer-motion'],
          'ui-components': ['@radix-ui/react-slot', '@radix-ui/react-toast', '@radix-ui/react-tooltip'],
        },
        // Nombres de archivos optimizados
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
    
    // Límites de tamaño
    chunkSizeWarningLimit: 1000,
    
    // Optimizaciones adicionales
    sourcemap: false,
    reportCompressedSize: false,
  },
  
  // Configuración de preview
  preview: {
    port: 4173,
    open: false,
  },
  
  // Configuración de servidor de desarrollo
  server: {
    port: 3000,
    open: false,
  },
};
