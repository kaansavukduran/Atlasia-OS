import { state, save } from "./storage";
import { icon } from "./common";

// The student's snapshot is independent from autosaved inputs and the
// shipped example. Opening an example never replaces this snapshot.
export function versionsBar(
  id: number,
  read: () => string,
  load: (s: string) => void,
) {
  const el = document.createElement("div");
  el.className = "lab-versions";
  el.innerHTML =
    '<button type="button">' +
    icon("Save") +
    'Sürümümü sakla</button><button type="button">' +
    icon("FolderOpen") +
    'Sürümümü aç</button><span role="status"></span>';
  const [store, recover] = el.querySelectorAll("button"),
    status = el.querySelector("span")!;
  recover.disabled = state.variants[id] === undefined;
  store.onclick = async () => {
    try {
      const next = read();
      if (
        !recover.disabled &&
        next !== state.variants[id] &&
        !confirm(
          "Bu ders için sakladığın sürümün yerine ekrandaki çalışmayı kaydetmek istiyor musun?",
        )
      )
        return;
      state.variants[id] = next;
      recover.disabled = false;
      await save();
      status.textContent = document.body.classList.contains("warning")
        ? "Bu oturumda saklandı. Kalıcı kayıt için yedek al."
        : "Sürüm saklandı.";
    } catch {
      status.textContent = "Geçerli değerler gir ve yeniden dene.";
    }
  };
  recover.onclick = () => {
    try {
      load(state.variants[id]);
      status.textContent = "Saklanan sürüm açıldı.";
    } catch {
      status.textContent = "Bu sürüm açılamadı. Çalışan örneğe dönebilirsin.";
    }
  };
  return el;
}
