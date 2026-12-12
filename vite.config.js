import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/

export default defineConfig(({ mode }) => ({
  //pasa el dato segun que comando ejecutes (run build /run dev)
  base: mode === 'production' ? '/herrera_camila_final/' : '/',

  plugins: [
    react(),
    tailwindcss(),
  ],
}));
