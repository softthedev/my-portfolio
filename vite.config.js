import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Host 127.0.0.1 (not 0.0.0.0) so Vite starts on Android/Acode phones.
// Vite crashes on Android when the host is 0.0.0.0, because it lists the
// network interfaces of the phone and Android blocks that call.
// To open the site from other devices, run: npm run dev -- --host 0.0.0.0
export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', port: 3000 },
  preview: { host: '127.0.0.1', port: 3000 },
});
