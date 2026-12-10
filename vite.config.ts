import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@assets": path.resolve(__dirname, "src/assets"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5175,
    // 개발 중 /api 요청을 로컬 Vercel Functions 서버(api/search.js)로 전달한다.
    // 운영에서는 프론트와 함수가 같은 도메인에 배포되므로 proxy가 필요 없다.
    proxy: {
      "/api": "http://localhost:8080",
    },
  },
});
