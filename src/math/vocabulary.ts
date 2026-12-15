import { esc } from "../common";
import type { Topic } from "./model";

export const termIndex = (t: Topic) =>
  t.terms.map(([word, , english]) => word + " " + english).join(" ");
export function termLink(i: number, text: string) {
  return `<button class="term-link" data-m="concept-${i}" aria-haspopup="dialog">${esc(text)}</button>`;
}

// Match only the terms of this lesson. Short symbols are case-sensitive.
// Work on plain text and escape each slice so '<', '>' and '&' stay literal.
export function explainTerms(t: Topic) {
  const used = new Set<number>();
  return (text: string) => {
    const hits: { start: number; end: number; i: number }[] = [];
    t.terms.forEach(([word], i) => {
      if (used.has(i) || /^\d+$/.test(word)) return;
      const exact = word.length === 1 || /\d/.test(word);
      const label = exact ? word : word.toLocaleLowerCase("tr");
      const source = exact ? text : text.toLocaleLowerCase("tr");
      const alpha = /[\p{L}\p{N}_]/u;
      let pos = source.indexOf(label);
      while (pos >= 0) {
        const end = pos + label.length;
        if (
          !(alpha.test(word[0]) && alpha.test(text[pos - 1] ?? "")) &&
          !(alpha.test(word.at(-1)!) && alpha.test(text[end] ?? ""))
        ) {
          hits.push({ start: pos, end, i });
          break;
        }
        pos = source.indexOf(label, pos + 1);
      }
    });
    let cursor = 0,
      html = "";
    for (const { start, end, i } of hits.sort(
      (a, b) => a.start - b.start || b.end - a.end,
    )) {
      if (start < cursor) continue;
      html +=
        esc(text.slice(cursor, start)) + termLink(i, text.slice(start, end));
      cursor = end;
      used.add(i);
    }
    return html + esc(text.slice(cursor));
  };
}
