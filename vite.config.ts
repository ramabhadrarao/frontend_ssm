import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  
  server: {
    host: '0.0.0.0', // allow external access
    port: 5173,
    allowedHosts: [
      'www.ssmtechnologies.co.in',
      'ssmtechnologies.co.in'
    ],
    // Proxy for local development (optional)
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false
      },
      '/health': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false
      }
    }
  },

  // Production build configuration
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    
    // Source maps: false for smaller build, true for debugging
    sourcemap: false,
    
    // Minification - 'esbuild' is faster, 'terser' is smaller (requires: npm install -D terser)
    minify: 'esbuild',
    
    // If using terser (after installing it), uncomment below:
    // minify: 'terser',
    // terserOptions: {
    //   compress: {
    //     drop_console: true,      // Remove console.log in production
    //     drop_debugger: true,     // Remove debugger statements
    //     pure_funcs: ['console.log', 'console.info', 'console.debug'],
    //   },
    // },
    
    // Chunk size warning limit
    chunkSizeWarningLimit: 1000,
    
    // Rollup options for code splitting
    rollupOptions: {
      output: {
        // Manual chunks for better caching
        manualChunks: {
          // React and React-DOM in one chunk
          'vendor-react': ['react', 'react-dom'],
          // Router in separate chunk
          'vendor-router': ['react-router-dom'],
          // UI library
          'vendor-ui': ['lucide-react'],
          // Form handling
          'vendor-forms': ['react-hook-form'],
        },
        
        // Asset file naming
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          
          if (/\.(png|jpe?g|svg|gif|tiff|bmp|ico)$/i.test(assetInfo.name)) {
            return `assets/images/[name]-[hash][extname]`;
          }
          
          if (/\.(woff|woff2|eot|ttf|otf)$/i.test(assetInfo.name)) {
            return `assets/fonts/[name]-[hash][extname]`;
          }
          
          return `assets/[name]-[hash][extname]`;
        },
        
        // Chunk file naming
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
    },
    
    // Target modern browsers
    target: 'es2015',
    
    // Enable CSS code splitting
    cssCodeSplit: true,
    
    // Ensure public files are copied
    copyPublicDir: true,
  },

  // Base path (use '/' for root domain deployment)
  base: '/',

  // Preview server configuration (for testing production build)
  preview: {
    port: 4173,
    host: true,
    strictPort: false,
  },

  // Define environment variables accessible in the app
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '1.0.0'),
  },
});