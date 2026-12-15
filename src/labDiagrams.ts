import { esc, seq } from "./common";
import { dependencies, type Frame } from "./experiments";
import { hex } from "./machine";

function schedule(frame: Frame, last: Frame) {
  const s = frame.schedule!,
    total = last.schedule!;
  const tick = frame.values!.length;
  const mean =
    total.rows.reduce((sum, t) => sum + t.wait, 0) / total.rows.length;
  return (
    '<figure class="schedule"><figcaption>İşlemci zaman çizelgesi · t = ' +
    tick +
    " <small>Kesikli kutular ilerideki dilimleri gösterir.</small></figcaption>" +
    '<div class="time-series">' +
    last
      .values!.map(
        (name, i) =>
          '<span class="task task-' +
          name +
          (i >= tick ? " future" : "") +
          '" title="' +
          i +
          "–" +
          (i + 1) +
          " · " +
          name +
          '" aria-label="t = ' +
          i +
          ", görev " +
          name +
          '">' +
          name +
          "</span>",
      )
      .join("") +
    "</div>" +
    '<div class="lab-scroll"><table><caption>Görevlerin durumu · zaman birimi</caption><thead><tr><th>Görev</th><th>Kalan</th><th>Beklediği</th><th>İlk çalışma</th><th>Bitiş</th></tr></thead><tbody>' +
    s.rows
      .map(
        (r) =>
          '<tr><th scope="row"><span class="task task-' +
          r.name +
          '">' +
          r.name +
          "</span></th><td>" +
          r.left +
          "</td><td>" +
          r.wait +
          "</td><td>" +
          (r.first ?? "·") +
          "</td><td>" +
          (r.end ?? "·") +
          "</td></tr>",
      )
      .join("") +
    "</tbody></table></div><p>Toplamda <b>" +
    total.changes +
    " görev değişimi</b> ve ortalama <b>" +
    mean.toLocaleString("tr", { maximumFractionDigits: 2 }) +
    " birim</b> bekleme.</p></figure>"
  );
}
function makeGraph(data: NonNullable<Frame["make"]>) {
  const positions: Record<string, [number, number]> = {
    "main.c": [50, 20],
    "math.h": [160, 20],
    "math.c": [270, 20],
    "main.o": [77, 90],
    "math.o": [243, 90],
    program: [160, 160],
  };
  const edges = Object.entries(dependencies)
    .flatMap(([target, sources]) =>
      sources.map((source) => {
        const [x, y] = positions[source],
          [tx, ty] = positions[target];
        return (
          '<path d="M' +
          x +
          " " +
          (y + 16) +
          " L" +
          tx +
          " " +
          (ty - 16) +
          '" stroke="' +
          (data.changed.includes(source) ? "var(--orange)" : "var(--dim)") +
          '" stroke-width="2"/>'
        );
      }),
    )
    .join("");
  const boxes = Object.entries(positions)
    .map(([name, [x, y]]) => {
      return (
        '<g transform="translate(' +
        x +
        "," +
        y +
        ')"><rect x="-45" y="-16" width="90" height="32" rx="5" stroke="' +
        (name === data.target ? "var(--orange)" : "var(--dim)") +
        '" stroke-width="' +
        (name === data.target ? 3 : 1) +
        '" fill="var(--bg)"/><text fill="var(--text)" text-anchor="middle" y="5">' +
        (data.changed.includes(name) ? "* " : "") +
        name +
        "</text></g>"
      );
    })
    .join("");
  return (
    '<figure class="dependency"><svg viewBox="0 0 320 182" role="img" aria-label="main.c ve math.h, main.o için gerekir. math.c ve math.h, math.o için gerekir. İki nesne birlikte programı oluşturur.">' +
    edges +
    boxes +
    "</svg><figcaption>* Değişen dosya · Kalın çerçeve incelenen hedef</figcaption></figure>"
  );
}

function gitGraph(nodes: NonNullable<Frame["git"]>) {
  // Time advances from left to right. Each arrow links to a parent.
  const width = Math.max(315, nodes.length * 62);
  const x = (i: number) => (width - nodes.length * 62) / 2 + 31 + i * 62;
  const edges = nodes
    .map((node, i) =>
      node.parents
        .map((p, j) => {
          const end = Number(p.slice(1)) - 1;
          const z = j ? 52 : 84;
          const arch = Math.min(50, 18 + 12 * (i - end));
          const y = z + (j ? -arch : arch);
          return (
            '<path d="M' +
            x(i) +
            " " +
            z +
            " C" +
            x(i) +
            " " +
            y +
            " " +
            x(end) +
            " " +
            y +
            " " +
            x(end) +
            " " +
            z +
            '" fill="none" stroke="' +
            (j ? "var(--orange)" : "var(--dim)") +
            '" stroke-width="1.8"/><path d="M' +
            (x(end) - 4) +
            " " +
            (z + (j ? -5 : 5)) +
            " l4 " +
            (j ? 5 : -5) +
            " 4 " +
            (j ? -5 : 5) +
            '" fill="none" stroke="' +
            (j ? "var(--orange)" : "var(--dim)") +
            '" stroke-width="1.8"/>'
          );
        })
        .join(""),
    )
    .join("");
  const circles = nodes
    .map(
      (n, i) =>
        "<g><title>" +
        esc(n.note) +
        '</title><rect x="' +
        (x(i) - 24) +
        '" y="52" width="48" height="32" rx="6" fill="var(--panel)" stroke="var(--dim)"/><text x="' +
        x(i) +
        '" y="73" fill="var(--text)" text-anchor="middle">' +
        n.id +
        "</text></g>",
    )
    .join("");
  return (
    '<figure class="git-history"><div class="lab-scroll" tabindex="0" role="region" aria-label="Kayıt ilişkileri"><svg viewBox="0 0 ' +
    width +
    ' 125" width="100%" aria-hidden="true">' +
    edges +
    circles +
    "</svg></div><figcaption>Alttaki ok ilk ebeveyne, üstteki ikinci ebeveyne gider. * Etkin dal.</figcaption></figure>"
  );
}

// Atlas emits parenthesized prefix expressions. Walk only bounded subtrees.
// For unusually deep expressions, the complete prefix text remains below.
function expression(line: string) {
  const root = line.match(/^(.+?) ← (.+)$|^(print|if|while) (.+)$/);
  if (!root) return "<li><code>" + esc(line) + "</code></li>";
  // A call is emitted as f(x). A variable followed by a distinct subtree
  // ("a (* b 2)") has a space before the opening parenthesis.
  const words =
    (root[2] ?? root[4]).match(/[a-zA-Z_]\w*\(|\(|\)|[^\s()]+/g) ?? [];
  let cursor = 0;
  function node(depth = 0): string {
    if (depth > 10 || cursor > 90) return "";
    const t = words[cursor++];
    if (!t || t === ")") return "";
    if (t.endsWith("(")) {
      const label = t === "(" ? words[cursor++] : t.slice(0, -1);
      const left = node(depth + 1);
      if (!left) return "";
      const right = t === "(" ? node(depth + 1) : "";
      if (words[cursor++] !== ")") return "";
      return (
        "<li><code>" + esc(label) + "</code><ul>" + left + right + "</ul></li>"
      );
    }
    return "<li><code>" + esc(t) + "</code></li>";
  }
  const children = node();
  return (
    "<li><code>" +
    esc(root[1] ?? root[3]) +
    "</code><ul>" +
    (children && cursor === words.length
      ? children
      : "<li><code>" + esc(root[2] ?? root[4]) + "</code></li>") +
    "</ul></li>"
  );
}
function packet(data: NonNullable<Frame["packet"]>) {
  const { total, ack, length, lost } = data;
  return (
    "<figure><figcaption>Bayt numarası · ✓ onaylandı, " +
    (lost ? "× kayıp" : "→ yolda") +
    '</figcaption><div class="trace-values">' +
    seq(total)
      .map((i) => {
        const active = i >= ack && i < ack + length;
        return (
          '<code class="' +
          (active ? "marked" : "") +
          '">' +
          (i < ack ? "✓ " : active ? (lost ? "× " : "→ ") : "") +
          i +
          "</code>"
        );
      })
      .join("") +
    "</div></figure>"
  );
}
function orbit(frames: Frame[], idx: number) {
  const scale =
    100 / Math.max(1, ...frames.map((f) => Math.hypot(...f.point!)));
  const coords = (f: Frame) => [f.point![0] * scale, -f.point![1] * scale];
  const [x, y] = coords(frames[idx]);
  const path = frames
    .slice(0, idx + 1)
    .map((f) => coords(f).join(","))
    .join(" ");
  return (
    '<svg role="img" aria-label="Merkez ve cismin izlediği yol" viewBox="-135 -115 270 230" class="orbit"><circle r="' +
    scale +
    '" fill="none" stroke="#747888" stroke-dasharray="3 5"/><circle r="5" fill="#ff804d"/><polyline fill="none" stroke="#65b1ff" stroke-width="2" points="' +
    path +
    '"/><circle fill="white" cx="' +
    x +
    '" cy="' +
    y +
    '" r="4"/></svg>'
  );
}

export function diagram(kind: string, frames: Frame[], idx: number) {
  const f = frames[idx];
  if (f.schedule) return schedule(f, frames.at(-1)!);
  if (f.point) return orbit(frames, idx);
  if (f.make) return makeGraph(f.make);
  if (f.packet) return packet(f.packet);
  if (f.syntax) {
    if (idx === 0)
      return (
        '<div class="trace-values">' +
        f.syntax
          .map(
            (x) =>
              '<code class="' +
              (/^\d/.test(x) ? "marked" : "") +
              '">' +
              esc(x) +
              "</code>",
          )
          .join("") +
        "</div>"
      );
    return (
      '<div class="syntax-tree lab-scroll"><ul>' +
      f.syntax.map(expression).join("") +
      "</ul></div>"
    );
  }
  if (kind === "shell")
    return (
      '<div class="pipe-trace">' +
      frames
        .map(
          (s, i) =>
            '<code class="' +
            (idx === i ? "marked" : "") +
            '">' +
            esc(s.title) +
            "</code>",
        )
        .join("<span>→</span>") +
      "</div>"
    );
  if (!f.values) return "";
  const values = f.values
    .map((v, i) => {
      const small =
        kind === "pointer"
          ? "x[" + i + "] · " + hex(4096 + i * 4, 4)
          : kind === "fs"
            ? "Blok " + i
            : "";
      return (
        '<code class="' +
        (f.marked?.includes(i) ? "marked" : "") +
        '">' +
        (small ? "<small>" + small + "</small>" : "") +
        (kind === "pointer" && f.marked?.includes(i) ? "*p → " : "") +
        esc(v) +
        "</code>"
      );
    })
    .join(kind === "ipc" ? "<span>→</span>" : "");
  return (
    (f.git ? gitGraph(f.git) : "") +
    '<div class="trace-values trace-' +
    kind +
    '">' +
    values +
    "</div>"
  );
}
