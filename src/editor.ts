import { EditorView, lineNumbers, keymap } from "@codemirror/view";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
export function editor(
  host: HTMLElement,
  doc: string,
  update: (s: string) => void,
  init: string,
) {
  const bar = document.createElement("div");
  bar.textContent = "main.asm";
  const button = document.createElement("button");
  button.textContent = "Örneği yükle";
  bar.append(button);
  host.append(bar);
  const view = new EditorView({
    doc,
    parent: host,
    extensions: [
      lineNumbers(),
      history(),
      keymap.of([...defaultKeymap, ...historyKeymap]),
      EditorView.darkTheme.of(true),
      EditorView.contentAttributes.of({ "aria-label": "Assembly kodu" }),
      EditorView.updateListener.of((e) => {
        if (e.docChanged) update(e.state.doc.toString());
      }),
    ],
  });
  button.onclick = () =>
    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: init },
    });
  return () => view.destroy();
}
