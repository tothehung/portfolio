import { defineConfig } from 'vite';

export default defineConfig({
  base: '/portfolio/', // Đường dẫn tương đối khi deploy trên GitHub Pages (tên repo)
  build: {
    outDir: 'dist',
  }
});
