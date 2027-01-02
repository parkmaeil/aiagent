import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from "path"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      // admin/index.html 은 공지 관리자 화면(/admin)입니다.
      // /rag 는 공유 미리보기(og) 태그가 들어간 rag.html 로 내보냅니다
      input: { main: path.resolve(__dirname, "index.html"), rag: path.resolve(__dirname, "rag.html"), card: path.resolve(__dirname, "card.html"), admin: path.resolve(__dirname, "admin/index.html") },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
