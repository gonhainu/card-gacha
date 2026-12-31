import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // Rust 側のエラーが流れて消えないようにする
  clearScreen: false,
  server: {
    // src-tauri/tauri.conf.json の devUrl と合わせる
    port: 5173,
    strictPort: true,
    watch: { ignored: ['**/src-tauri/**'] },
  },
  build: {
    // Windows は WebView2 (Chromium)、macOS と Linux は WebKit
    target:
      process.env.TAURI_ENV_PLATFORM === 'windows' ? 'chrome105' : 'safari13',
  },
});
