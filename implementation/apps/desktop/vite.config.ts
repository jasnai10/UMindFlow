import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          math: ["katex"],
          sourceCore: [
            "@codemirror/view",
            "@codemirror/state",
            "@codemirror/commands",
            "@codemirror/language",
          ],
          visual: [
            "prosemirror-model",
            "prosemirror-view",
            "prosemirror-commands",
            "prosemirror-state",
            "prosemirror-keymap",
          ],
          typesetting: ["tex2typst"],
        },
      },
    },
  },
});
