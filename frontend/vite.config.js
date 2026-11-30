import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import flowbiteReact from "flowbite-react/plugin/vite";

const frontendRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss(), flowbiteReact()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        app: resolve(frontendRoot, "index.html"),
        storefront: resolve(frontendRoot, "html/index.html"),
        customerLogin: resolve(frontendRoot, "html/login.html"),
        customerRegistration: resolve(frontendRoot, "html/cadastro.html"),
        shopLogin: resolve(frontendRoot, "html/loja-login.html"),
        shopRegistration: resolve(frontendRoot, "html/loja-cadastro.html"),
        shopPanel: resolve(frontendRoot, "html/painelLojista.html"),
      },
    },
  },
});