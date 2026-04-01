import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React
          'vendor-react': [
            'react',
            'react-dom',
            'react-router-dom'
          ],
          // Redux
          'vendor-redux': [
            '@reduxjs/toolkit',
            'react-redux'
          ],
          // Supabase
          'vendor-supabase': [
            '@supabase/supabase-js'
          ],
          // Animations
          'vendor-framer': [
            'framer-motion'
          ],
          // GSAP (heaviest animation library)
          'vendor-gsap': [
            'gsap'
          ],
          // UI utilities
          'vendor-ui': [
            'lucide-react',
            'react-hot-toast'
          ],
        }
      }
    },
    // Increase warning limit slightly
    chunkSizeWarningLimit: 600,
  }
})
