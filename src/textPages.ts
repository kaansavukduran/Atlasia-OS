// Keep selection and undo history intact while paging the native text field.
export function editorPages(code: HTMLTextAreaElement) {
  const bar = document.createElement("div");
  bar.className = "project-bar";
  bar.hidden = true;
  bar.innerHTML =
    "<button data-code-back>Önceki satırlar</button><button data-code-next>Sonraki satırlar</button>";
  (code.closest("label") ?? code).after(bar);
  const [back, next] = bar.querySelectorAll("button");
  function update() {
    const max = code.scrollHeight - code.clientHeight;
    if (bar.hidden !== max <= 1) bar.hidden = max <= 1;
    back.disabled = code.scrollTop < 1;
    next.disabled = code.scrollTop >= max - 1;
  }
  function move(direction: number) {
    const line = parseFloat(getComputedStyle(code).lineHeight) || 20;
    const rows = Math.max(1, Math.floor(code.clientHeight / line) - 2);
    code.scrollTop += direction * rows * line;
    update();
  }
  back.onclick = () => move(-1);
  next.onclick = () => move(1);
  code.onscroll = update;
  code.addEventListener("input", update);
  const observer = new ResizeObserver(() => {
    if (!code.isConnected) observer.disconnect();
    else update();
  });
  observer.observe(code);
  return update;
}
