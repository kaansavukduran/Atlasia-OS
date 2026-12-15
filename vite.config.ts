import { defineConfig } from "vite";
export default defineConfig({
  base: "/Atlasia-OS/",
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "arithmetic",
              test: /[/\\]src[/\\]math[/\\](?:draw|foundation|origins|algebra|integers)\.ts/,
              priority: 1,
            },
            {
              name: "mathematics",
              test: /[/\\]src[/\\]math[/\\](?!(view|vocabulary))/,
            },
            {
              name: "scenes",
              test: /[/\\]src[/\\](?:systemActivities|mathActivities|precision|softwareActivities|play|beginnings)\.ts/,
            },
            {
              name: "readings",
              test: /[/\\]src[/\\](?:study|landmarks|mathBridges|mathDepth|softwareLinks|systemDepth|systemBridges)\.json/,
            },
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
