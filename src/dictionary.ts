import { q, esc } from "./common";
import { lessons } from "./lessons";
export const normalize = (s: string) =>
  s.toLowerCase().replaceAll("ı", "i").normalize("NFD").replace(/\p{M}/gu, "");
export function dictionary(terms: string[][], id: number) {
  const input = q("#lookup") as HTMLInputElement;
  const lesson = lessons[id];
  const text = normalize(
    [lesson.title, lesson.intro, lesson.detail, lesson.extra, lesson.task].join(
      " ",
    ),
  ).split(/[^a-z0-9]+/);
  const rows = terms.map(([name, definition]) => {
    const term = normalize(name);
    return {
      term,
      related: text.some(
        (w) => w === term || (term.length > 3 && w.startsWith(term)),
      ),
      html: `<details><summary>${esc(name)}</summary><p>${esc(definition)}</p></details>`,
    };
  });
  function update() {
    const query = normalize(input.value.trim());
    const visible = rows.filter((x) => x.term.includes(query));
    const group = (related: boolean) =>
      visible
        .filter((x) => x.related === related)
        .map((x) => x.html)
        .join("");
    const near = group(true),
      other = group(false);
    q("#entries").innerHTML =
      (near ? "<h3>Bu derste</h3>" + near : "") +
        (other ? "<h3>Sözlük · " + visible.length + "</h3>" + other : "") ||
      "Eşleşen terim bulunamadı.";
  }
  input.oninput = update;
  update();
  input.focus();
}
