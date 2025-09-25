import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// Use Node.js __dirname directly

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
