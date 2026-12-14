import { defineConfig } from "vite";
export default defineConfig({
  base: "/Atlasia-OS/",
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "lessons",
              test: /[/\\]src[/\\](early|late|middle)(\.txt|Sources\.ts)/,
            },
            { name: "glossary", test: /[/\\]src[/\\]terms\.txt/ },
            {
              name: "curriculum",
              test: /[/\\]src[/\\](path\.txt|advanced\.ts|historyModels\.ts|historyLessons\.ts)/,
            },
          ],
        },
      },
    },
  },
});
