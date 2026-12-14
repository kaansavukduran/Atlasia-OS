import { esc, seq } from "./common";
import { signals } from "./circuit";
import { type CPU, hex } from "./machine";

export const logic: Record<string, string> = {
  AND: "Seri iki yolun ikisi de kapanmalı. Yalnızca A ve B birlikte 1 iken çıkış 1 olur.",
  OR: "Paralel yollardan birinin iletmesi yeterlidir. İki giriş de 0 olursa çıkış 0 olur.",
  NOT: "Tersleyici girişin tümleyenini verir. A değeri 0 iken çıkış 1, 1 iken 0 olur.",
  NAND: "Önce iki girişin AND sonucu alınır, ardından terslenir. Sadece iki giriş de 1 iken çıkış 0 olur.",
  NOR: "İki girişin OR sonucu terslenir. Yalnızca iki giriş de 0 iken çıkış 1 olur.",
  XOR: "İki giriş farklı olduğunda çıkış 1 olur. Aynı olduklarında birbirlerini götürürler.",
  XNOR: "İki girişin eşitliğini sınar. İki sıfır da iki bir de çıkışı 1 yapar.",
};
export function relay(op: string, a: number, b: number) {
  if (!["AND", "OR"].includes(op)) return "";
  const parallel = op === "OR",
    lit = parallel ? a || b : a && b;
  const contact = (x: number, y: number, label: string, on: number) =>
    '<g transform="translate(' +
    x +
    "," +
    y +
    ')"><circle r="3"/><circle cx="40" r="3"/><path d="M0 0 L40 ' +
    (on ? 0 : -20) +
    '"/><text x="20" y="20" text-anchor="middle" fill="var(--text)" stroke="none">' +
    label +
    " · " +
    (on ? "iletir" : "keser") +
    "</text></g>";
  return (
    '<figure class="relay"><svg viewBox="0 0 330 ' +
    (parallel ? 126 : 88) +
    '" role="img" aria-label="' +
    (parallel ? "Paralel" : "Seri") +
    " röle kontakları. Lamba " +
    (lit ? "yanıyor" : "sönük") +
    '."><g fill="none" stroke="' +
    (lit ? "var(--orange)" : "var(--dim)") +
    '" stroke-width="2"><path d="M16 56H76 M248 56H279"/><text x="16" y="45" fill="var(--text)" stroke="none">+</text>' +
    (parallel
      ? '<path d="M76 56V28H142 M76 56V94H142 M182 28H248V94H182"/>' +
        contact(142, 28, "A", a) +
        contact(142, 94, "B", b)
      : '<path d="M116 56H203 M243 56H248"/>' +
        contact(76, 56, "A", a) +
        contact(203, 56, "B", b)) +
    '<circle cx="294" cy="56" r="15" fill="' +
    (lit ? "var(--orange)" : "none") +
    '"/><path d="M284 46l20 20m0-20l-20 20" stroke="' +
    (lit ? "var(--bg)" : "var(--dim)") +
    '"/></g></svg><figcaption>Röle kontakları · ' +
    (parallel ? "paralel" : "seri") +
    " · Lamba " +
    (lit ? "yanıyor" : "sönük") +
    "</figcaption></figure>"
  );
}
export function carries(a: number, b: number) {
  let carry = 0;
  const rows = seq(8).map((i) => {
    const x = (a >> i) & 1,
      y = (b >> i) & 1,
      c = carry;
    const total = x + y + c;
    carry = total >> 1;
    return (
      '<tr><th scope="row">' +
      i +
      "</th><td>" +
      x +
      "</td><td>" +
      y +
      "</td><td>" +
      c +
      "</td><td>" +
      (total & 1) +
      '</td><td class="' +
      (carry ? "lit" : "") +
      '">' +
      carry +
      "</td></tr>"
    );
  });
  return (
    '<details class="carry-table"><summary>Her bitin hesabı</summary><div class="lab-scroll"><table><caption>Sağdan sola · bit 0 en sağdaki</caption><thead><tr><th>Bit</th><th>A</th><th>B</th><th>Gelen elde</th><th>Bit sonucu</th><th>Yeni elde</th></tr></thead><tbody>' +
    rows.join("") +
    "</tbody></table></div></details>"
  );
}
const operationWhy: Record<string, string> = {
  MOV: "Komutun içindeki sabit ilk yazmaca yüklendi.",
  COPY: "Kaynak yazmaç korundu. Değerinin kopyası hedefe yazıldı.",
  ADD: "ALU iki yazmacı topladı. İlk yazmaç yalnız alt sekiz biti tutar.",
  INC: "Yazmacın değerine bir eklendi.",
  SUB: "İlk değerden ikincisi çıkarıldı. Ödünç gerekirse C açılır.",
  DEC: "Yazmacın değerinden bir çıkarıldı.",
  CMP: "Fark yalnızca bayrakları günceller. Değerler eşitse Z = 1 olur.",
  JMP: "PC sıradaki komut yerine belirtilen hedefe ayarlandı.",
  PUSH: "Bayt yığına yazıldı, SP bir alttaki boş hücreye indi.",
  POP: "SP bir arttı. Tepedeki bayt hedef yazmaca alındı.",
  RET: "Yığındaki düşük ve yüksek bayt birleştirilerek PC’ye aktarıldı.",
  CALL: "Dönüş adresinin iki baytı yığına yazıldı ve yordam seçildi.",
  INT: "Bu eğitim modelinde INT dönüş adresini saklayarak yordamı çağırır.",
  OUT: "Yazmaçtaki sayı onluk metin olarak çıkışa eklendi.",
  HALT: "Makine durdu. Kodun başına dönmek için Sıfırla’yı kullan.",
  SHL: "Bitler sola kaydı. En soldaki bit C bayrağına gitti.",
  SHR: "Bitler sağa kaydı. En sağdaki bit C bayrağına gitti.",
  NOP: "Veriyi değiştirmeden sıradaki komuta geçildi.",
};
export function bus(cpu: CPU, source: string) {
  const { last, program, mem, pc, sp, address, zero } = cpu;
  const [from, op] = last.split(/\s+/);
  if (!op)
    return (
      '<div class="cpu-bus">PC → ' + hex(pc, 4) + " · İlk komut hazır</div>"
    );
  let why = operationWhy[op];
  const start = Number(from),
    line = program.lines.get(start);
  if (op === "LOAD")
    why =
      "RAM[" +
      hex(address, 4) +
      "] → yazmaç. Hücredeki " +
      mem[address] +
      " korundu.";
  if (op === "STORE")
    why =
      "Yazmaç → RAM[" +
      hex(address, 4) +
      "] · " +
      mem[address] +
      (address === 65535
        ? ". Son adrese yazıldığı için ekranda karaktere dönüştü."
        : ".");
  if (op === "JZ" || op === "JNZ")
    why =
      "Z = " +
      Number(zero) +
      ". " +
      ((op === "JZ") === zero
        ? "Koşul sağlandı, hedefe atlandı."
        : "Koşul sağlanmadı, sıradaki komuta geçildi.");
  if (["AND", "OR", "XOR"].includes(op))
    why = op + " işlemi sekiz bit çiftine ayrı ayrı uygulandı.";
  const depth = 65534 - sp;
  const path =
    op === "STORE"
      ? ["Yazmaç", "Veri yolu", "RAM"]
      : op === "LOAD"
        ? ["RAM", "Veri yolu", "Yazmaç"]
        : [
              "ADD",
              "SUB",
              "SHR",
              "SHL",
              "AND",
              "OR",
              "XOR",
              "INC",
              "DEC",
              "CMP",
            ].includes(op)
          ? ["Yazmaç", "ALU", op === "CMP" ? "Bayraklar" : "Yazmaç"]
          : op === "PUSH"
            ? ["Yazmaç", "Veri yolu", "Yığın"]
            : op === "POP"
              ? ["Yığın", "Veri yolu", "Yazmaç"]
              : op === "OUT"
                ? ["Yazmaç", "Çıkış", "Ekran"]
                : ["MOV", "COPY"].includes(op)
                  ? [op === "MOV" ? "Komut" : "Yazmaç", "Veri yolu", "Yazmaç"]
                  : ["Adres", "RAM", "IR"];
  return (
    '<div class="cpu-bus"><div class="bus-path">' +
    path.map((t) => "<code>" + t + "</code>").join(" → ") +
    "</div><b>" +
    from +
    " → " +
    esc(line === undefined ? op : source.split("\n")[line].trim()) +
    "</b><br>" +
    esc(why) +
    "</div>" +
    (depth > 0
      ? '<div class="cpu-stack">Yığın · ' +
        depth +
        " bayt · üstten aşağı " +
        seq(Math.min(depth, 6))
          .map((i) => "<code>" + hex(mem[sp + 1 + i]) + "</code>")
          .join(" ") +
        (depth > 6 ? " …" : "") +
        "</div>"
      : "")
  );
}
export function reason(
  kind: string,
  v: number[],
  gate: string,
  wire: number[],
) {
  switch (kind) {
    case "gate":
      if (gate !== "Devre") return logic[gate];
      if (!wire.length)
        return "NAND kapısı ekle. Her giriş yalnızca A, B, C veya daha önceki bir kapıyı okuyabilir.";
      return (
        "Son kapının çıkışı " +
        signals(wire, v[0], v[1], v[2]).at(-1) +
        ". NAND yalnız iki girişi de 1 olduğunda 0 verir."
      );
    case "alu":
      return gate === "ADD"
        ? "İki bit ve gelen elde toplanır. 2 veya 3 çıkarsa sola bir elde gider. C en son eldeyi, V işaretli taşmayı gösterir."
        : "Her sütundaki bitler bağımsız işlendi. " + logic[gate];
    case "bits":
      return "Açık bitlerin ağırlıkları toplanır. En sağdaki bitin ağırlığı 1’dir, her sola geçişte iki katına çıkar.";
    case "ram":
      return "Bir adres seçmek veriyi değiştirmez. Yazılabilir kipte yalnız seçtiğin hücrenin baytı değişir.";
    case "reg":
      return gate === "Tut"
        ? "Tut kipinde giriş değişse de Q korunur."
        : gate === "Artır"
          ? "Artır kipinde saat kenarı Q’ya bir ekler. 255’ten sonra sekiz bit sıfır olur."
          : "Yükle kipinde Q ancak saat kenarında girişin o anki değerini alır.";
    case "tape":
      return v[9]
        ? v[8] === 8
          ? "Sekiz kare de dolu. İdeal Turing bandı gerektiği kadar uzar."
          : "Okunan ilk 0 yerine 1 yazıldığı için makine durdu."
        : "Kafa 1 görünce yalnızca sağa geçer. Bir kareyi elle değiştirdiğinde tarama başa döner.";
    default:
      return "";
  }
}
