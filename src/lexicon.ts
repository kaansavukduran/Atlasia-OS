import raw from "./terms.txt?raw";
export const normalize = (s: string) =>
  s.toLowerCase().replaceAll("ı", "i").normalize("NFD").replace(/\p{M}/gu, "");
export const lexicon = raw
  .trim()
  .split("\n")
  .map((line) => {
    const [name, tr, en, definition, example, id] = line.split("|");
    return {
      name,
      tr,
      en,
      definition,
      example,
      lesson: Number(id),
      key: normalize([name, tr, en].join(" ")),
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name, "tr"));
