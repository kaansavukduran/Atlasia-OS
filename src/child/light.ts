import {
  type Stories,
  hit,
  at,
  disk,
  box,
  line,
  stone,
  leaf,
  apple,
  bird,
  dots,
  ink,
  teal,
  red,
  gold,
  cream,
} from "./kit";

const copper = "#9a532d";
const steel = "#64787d";
const shade = (x: number, y: number, r: number) =>
  `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r / 8}" fill="#704323" opacity=".17"/>`;

// Only the number of stones on the tray changes. Different lamp sizes make
// the two positions recognizable before the words "right" and "left".
function bulb(x: number, y: number, on: boolean, scale = 1) {
  return at(
    x,
    y,
    (on
      ? disk(0, 0, 61, "#ffe29a") +
        dots(
          7,
          (i) =>
            `<g transform="rotate(${45 * i - 135})">${line("M0-54v-12", "#c96a20", 6)}</g>`,
        )
      : "") +
      `<path d="M-23 55C-24 31-43 32-43 0A43 43 0 1 1 43 0C43 31 24 32 23 55Z" fill="${on ? "#ffcf42" : "#d4ded9"}" stroke="${ink}" stroke-width="4"/>` +
      line("M-29-6Q-24-25-6-29", "#fffcee", 8) +
      line("M-9 55L-15 7M9 55L15 7", steel, 4) +
      line("M-15 7l7-8 8 8 8-8 7 8", on ? "#fffdf0" : ink, 6) +
      box(-30, 47, 60, 33, steel, 10, ink) +
      line("M-20 57h40 M-20 68h40", "#b5ccd0", 4),
    scale,
  );
}
function lamps(big: boolean, small: boolean, first = false) {
  const count = (big ? 2 : 0) + (small ? 1 : 0);
  return (
    box(153, 216, 294, 84, "#be6d37", 36, copper) +
    box(153, 208, 294, 80, "#ffd69b", 36, copper) +
    box(165, 218, 270, 60, "#ffefc4", 27, "#cf8f51") +
    dots(count, (i) => stone(300 + 85 * (i - (count - 1) / 2), 247, 0.94)) +
    (first
      ? bulb(300, 102, small, 1.12)
      : bulb(180, 88, big, 1.25) + bulb(420, 126, small, 0.78))
  );
}
const allLamps = dots(4, (i) =>
  at(
    150 + (i % 2) * 300,
    80 + Math.floor(i / 2) * 160,
    box(-137, -73, 274, 146, "#fffbeb", 26, "#e0be87") +
      at(-138, -72, lamps(i >= 2, i % 2 === 1), 0.46),
  ),
);

// A card chooses the warp threads that appear above the broad weft band.
const card = (x: number, y: number, holes: number[], s = 1) =>
  at(
    x,
    y,
    box(-179, -42, 358, 96, "#b56e40", 20, "#683d27") +
      box(-179, -46, 358, 92, "#f4bc76", 20, "#683d27") +
      line("M-157-35h314", "#ffe3a5", 6) +
      holes
        .map(
          (dx) =>
            disk(dx, 0, 29, "#8a4a2a", "#65341b") + disk(dx, 4, 24, cream),
        )
        .join(""),
    s,
  );
function loom(holes: number[], pressed: boolean) {
  const lifted = (i: number) => pressed && holes.includes(i);
  const thread = (i: number) =>
    at(
      300 + i,
      0,
      line("M0 200v100", "#663925", 25) +
        line("M0 200v100", i < 0 ? red : teal, 19) +
        dots(6, (j) =>
          line(`M-6 ${207 + 16 * j}l12-7`, i < 0 ? "#f69759" : "#6fbea7", 4),
        ),
    );
  const sides = [-100, 100];
  return (
    sides.map(thread).join("") +
    box(103, 221, 394, 54, "#efbe72", 11, copper) +
    dots(4, (i) => line(`M114 ${231 + 11 * i}h370`, "#fff0b1", 6)) +
    sides.filter(lifted).map(thread).join("") +
    card(300, 142, holes) +
    sides
      .map((i) =>
        at(
          300 + i,
          lifted(i) ? 69 : 0,
          box(-10, 40, 20, 55, steel, 10, ink) +
            line("M-4 67v15", "#e5eeed", 4) +
            disk(0, 41, 27, i < 0 ? red : teal, ink) +
            line("M-16 38q2-10 13-13", cream, 5),
        ),
      )
      .join("")
  );
}
const chooseCard =
  at(120, 1, loom([100], true), 0.6) +
  card(150, 254, [-100], 0.72) +
  card(450, 254, [-100, 100], 0.72);

// The bulb, cell and wires keep their positions when a second switch is added.
function cell(x: number, y: number) {
  return at(
    x,
    y,
    shade(0, 43, 91) +
      box(-91, -19, 182, 38, steel, 6, ink) +
      box(-78, -35, 156, 70, "#4a6b77", 10, ink) +
      box(25, -35, 53, 70, "#ec8d42", 9, ink) +
      line("M-64-23H10M38-23h26", "#eccca2", 5) +
      `<path d="M-14-21l-27 25h16l-5 18L-4-5h-15Z" fill="${gold}" stroke="#ffeaa3" stroke-width="2"/>`,
  );
}
const wire = (d: string) => line(d, ink, 14) + line(d, teal, 7);
function bridge(x: number, down: boolean, mark?: "apple" | "leaf") {
  const lever = `<g transform="rotate(${down ? 0 : -40})">${
    line("M0 0h98", ink, 21) +
    line("M0 0h98", gold, 13) +
    (mark
      ? disk(61, 0, 32, cream, ink) +
        at(61, 0, mark === "apple" ? apple(0, 0, 0.64) : leaf(0, 0, 0.64))
      : disk(70, 0, 18, red, ink) + disk(65, -6, 5, "#ffc9a5"))
  }</g>`;
  return at(
    x - 49,
    143,
    disk(98, 0, 14, copper, ink) +
      disk(98, 0, 6, gold) +
      lever +
      disk(0, 0, 13, steel, ink) +
      disk(-2, -2, 5, cream),
  );
}
function circuit(first: boolean | null, second?: boolean) {
  const lit = first === true && second !== false;
  return (
    wire(
      "M116 143H79Q55 143 55 167V227Q55 251 79 251H211 M214 143H279 M321 143H386 M484 143H521Q545 143 545 167V227Q545 251 521 251H389",
    ) +
    (first === null
      ? disk(116, 143, 12, copper, ink) + disk(214, 143, 12, copper, ink)
      : bridge(165, first, second === undefined ? undefined : "apple")) +
    (second === undefined
      ? wire("M386 143H484")
      : bridge(435, second, "leaf")) +
    bulb(300, 79, lit) +
    cell(300, 251)
  );
}
const left = (label: string, miss = "") => hit(165, 117, label, miss, 144, 136);
const right = (label: string, miss = "") =>
  hit(435, 117, label, miss, 144, 136);
const lamp = hit(
  300,
  90,
  "Lamba",
  "Lambaya giden yolda bir boşluk var. Köprüyü indir.",
  106,
  140,
);

// A print and a feed are separate operations. Only the wheel advances
// the paper. A stamp already printed moves with the sheet.
function press(n: number, fresh = false) {
  const x = 355;
  const gear = at(
    510,
    173,
    dots(
      12,
      (i) =>
        `<g transform="rotate(${(i - n) * 30})">${box(-9, -73, 18, 28, "#b86c33", 4, "#603d2c")}</g>`,
    ) +
      disk(0, 0, 58, gold, "#603d2c") +
      disk(0, 0, 43, "#f8d879", copper) +
      dots(
        5,
        (i) =>
          `<g transform="rotate(${72 * i - n * 30})">${disk(0, -27, 9, i ? copper : red, "#603d2c")}</g>`,
      ) +
      disk(0, 0, 13, steel, ink) +
      disk(-3, -3, 4, cream),
  );
  return (
    box(28, 176, 543, 115, copper, 23, "#693e25") +
    box(38, 184, 397, 97, "#fffdf5", 8, ink) +
    dots(4, (i) =>
      at(
        x - 90 * i,
        232,
        (i === 0 ? fresh : i <= n)
          ? leaf(0, 0, 0.89)
          : disk(0, 0, 31, "none", "#e8ddc5"),
      ),
    ) +
    gear +
    at(
      x,
      99,
      box(-18, -50, 36, 60, red, 12, ink) +
        disk(0, -55, 31, red, ink) +
        line("M-20-58Q-16-72-4-73", "#ffc1a0", 6) +
        box(-64, -8, 128, 71, "#e4a361", 15, ink) +
        box(-68, 48, 136, 17, teal, 5, ink) +
        leaf(0, 19, 0.63),
    )
  );
}
const stampTarget = (miss = "") => hit(355, 91, "Damga", miss, 154, 162);
const wheelTarget = (miss = "") => hit(510, 173, "Çark", miss, 152, 154);

// The top row shows the two clues separately. The child finds a tile
// carrying both at once, including cases where each distractor satisfies one.
type Tile = [round: boolean, plant: boolean];
function tile(x: number, y: number, round: boolean, plant?: boolean) {
  return at(
    x,
    y,
    shade(0, 55, 53) +
      box(-53, -46, 106, 106, "#bf6b32", round ? 53 : 12, "#6e3c21") +
      box(-53, -53, 106, 106, "#ffdb86", round ? 53 : 12, "#6e3c21") +
      box(-44, -44, 88, 88, "#fff3c9", round ? 44 : 7, "#e7ad52") +
      (plant === undefined ? "" : plant ? leaf(0, 0, 0.9) : bird(0, 0, 0.9)),
  );
}
function clues([round, plant]: Tile) {
  return (
    box(164, 12, 272, 115, "#e1ecda", 30, "#417760") +
    box(201, 33, 72, 72, "none", round ? 36 : 8, ink) +
    (plant ? leaf(363, 70) : bird(363, 70))
  );
}
function find(say: string, goal: Tile, options: Tile[]) {
  const [round, plant] = goal;
  return {
    say,
    solo: true,
    art:
      clues(goal) +
      options.map(([a, b], i) => tile(126 + 174 * i, 222, a, b)).join(""),
    targets: options.map(([a, b], i) =>
      hit(
        126 + 174 * i,
        222,
        (b ? "Yapraklı " : "Kuşlu ") + (a ? "yuvarlak" : "kare"),
        a !== round
          ? round
            ? "Resim doğru. Ama bu parça köşeli. Yuvarlağı ara."
            : "Resim doğru. Ama bu parça yuvarlak. Kareyi ara."
          : b !== plant
            ? plant
              ? "Şekli buldun. Üstünde yaprak olanı ara."
              : "Şekli buldun. Üstünde kuş olanı ara."
            : "",
        140,
        135,
      ),
    ),
  };
}

export const light: Stories = {
  419: {
    title: "Işıkla haber ver",
    steps: [
      {
        say: "Bu bir lamba. Şimdi sönük. Işık vermesi için dokun.",
        art: lamps(false, false, true),
        targets: [hit(300, 119, "Sönük lamba", "", 152, 174)],
      },
      {
        say: "Işık yandı. Bu oyunda bir taş demek. Dokun, ışığı söndür.",
        art: lamps(false, true, true),
        targets: [hit(300, 119, "Yanan lamba", "", 152, 174)],
      },
      {
        say: "İki lamba da sönük. Tabak boş. Küçük lambayı yak.",
        art: lamps(false, false),
        targets: [
          hit(
            180,
            105,
            "Büyük lamba",
            "Bu büyük olan. Öbürü daha küçük.",
            160,
            180,
          ),
          hit(420, 133, "Küçük lamba", "", 116, 130),
        ],
      },
      {
        say: "Küçük ışık bir taş gösterdi. Büyük lambayı da yak.",
        art: lamps(false, true),
        targets: [
          hit(180, 105, "Büyük lamba", "", 160, 180),
          hit(
            420,
            133,
            "Küçük lamba",
            "Bu zaten yanıyor. Sönük lambaya dokun.",
            116,
            130,
          ),
        ],
      },
      {
        say: "Büyük ışık iki taş daha ekledi. Küçük ışığı söndür.",
        art: lamps(true, true),
        targets: [
          hit(
            180,
            105,
            "Büyük lamba",
            "Bu büyük ışık. İki taşı kalsın. Küçük olanı söndür.",
            160,
            180,
          ),
          hit(420, 133, "Küçük lamba", "", 116, 130),
        ],
      },
      {
        say: "İki taş kaldı. Üç taş göstermek için hangi ışığı yakarsın?",
        art: lamps(true, false),
        solo: true,
        targets: [
          hit(
            180,
            105,
            "Büyük lamba",
            "Bu ışık zaten yanıyor. Bir taş daha gerek.",
            160,
            180,
          ),
          hit(420, 133, "Küçük lamba", "", 116, 130),
        ],
      },
      {
        say: "İki lambayla dört haber verdik. Hiç taş yok, bir taş, iki taş, üç taş.",
        art: allLamps,
        targets: [],
      },
    ],
  },
  423: {
    title: "Kart ve ipler",
    steps: [
      {
        say: "Bu sert kâğıda kart diyelim. Kartın deliğine dokun.",
        art: card(300, 157, [-100]),
        targets: [
          hit(200, 157, "Delik"),
          hit(
            400,
            157,
            "Kartın düz yeri",
            "Burası kapalı. Kartın içinden görebildiğin yere bak.",
            152,
          ),
        ],
      },
      {
        say: "Her ipin bir çubuğu var. Hangi çubuk delikten geçer?",
        art: loom([-100], false),
        targets: [
          hit(200, 54, "Soldaki çubuk"),
          hit(
            400,
            54,
            "Sağdaki çubuk",
            "Bu çubuğun altında delik yok. Kart onu durdurur.",
          ),
        ],
      },
      {
        say: "Çubuk geçti. Onun ipi üste çıktı. Karta dokun, ters çevirelim.",
        art: loom([-100], true),
        targets: [hit(300, 143, "Kartı çevir", "", 362, 104)],
      },
      {
        say: "Delik yer değiştirdi. Şimdi hangi çubuk geçer?",
        art: loom([100], false),
        solo: true,
        targets: [
          hit(
            200,
            54,
            "Soldaki çubuk",
            "Delik artık bu çubuğun altında değil. Öbürüne bak.",
          ),
          hit(400, 54, "Sağdaki çubuk"),
        ],
      },
      {
        say: "Öbür ip üste çıktı. İki çubuğu da geçirecek kartı seç.",
        art: chooseCard,
        solo: true,
        targets: [
          hit(
            150,
            254,
            "Tek delikli kart",
            "Bu delikten tek çubuk geçer. Öbürüne de delik gerek.",
            270,
          ),
          hit(450, 254, "İki delikli kart", "", 270),
        ],
      },
      {
        say: "Her çubuğa bir delik var. Karta dokun, iki çubuk da insin.",
        art: loom([-100, 100], false),
        targets: [hit(300, 143, "İki delikli kart", "", 362, 104)],
      },
      {
        say: "İki ip de üstte. Kartın delikleri hangi iplerin kalkacağını gösterdi.",
        art: loom([-100, 100], true),
        targets: [],
      },
    ],
  },
  427: {
    title: "Lambanın yolu",
    steps: [
      {
        say: "Bu bir pil. Lambaya güç verir. Resimdeki pile dokun.",
        art: at(300, 154, cell(0, 0), 1.95),
        targets: [hit(300, 154, "Pil", "", 366, 166)],
      },
      {
        say: "Pilden lambaya giden bu ince yola tel deriz. Yoldaki boşluğu bul.",
        art: circuit(null),
        targets: [
          hit(165, 143, "Telin iki ucu", "", 144, 104),
          hit(
            300,
            90,
            "Lamba",
            "Lamba burada. Tele bak. İki ucu nerede ayrılmış?",
            106,
            140,
          ),
          hit(300, 251, "Pil", "Pili buldun. Şimdi telin iki ucunu ara.", 188),
        ],
      },
      {
        say: "İşte boşluğun üstüne bir köprü. Dokun da iki ucu birleştirsin.",
        art: circuit(false),
        targets: [left("Köprü"), lamp],
      },
      {
        say: "Yol birleşince elektrik dolaşabildi. Yanan lambayı göster.",
        art: circuit(true),
        targets: [
          left("Köprü", "Köprü iki ucu birleştirdi. Şimdi ışığı bul."),
          hit(300, 90, "Yanan lamba", "", 106, 140),
        ],
      },
      {
        say: "Bu köprüye anahtar denir. Kaldırınca ışığa ne olacak? Dene.",
        art: circuit(true),
        targets: [
          left("Anahtarı kaldır"),
          hit(
            300,
            90,
            "Lamba",
            "Işığı değiştirmek için teldeki küçük köprüyü oynat.",
            106,
            140,
          ),
        ],
      },
      {
        say: "Işık söndü. Lambayı yeniden yakabilir misin?",
        art: circuit(false),
        solo: true,
        targets: [
          left("Anahtar"),
          lamp,
          hit(300, 251, "Pil", "Pil yerinde. Bir de telin boşluğuna bak.", 188),
        ],
      },
      {
        say: "Lamba yine yandı. Pil yerinde ve elektrik yolun tamamını dolaşabiliyor.",
        art: circuit(true),
        targets: [],
      },
    ],
  },
  428: {
    title: "Bas ve kaydır",
    steps: [
      {
        say: "Bu bir damga. Ona dokun, kâğıda yaprak bassın.",
        art: press(0),
        targets: [
          stampTarget(),
          wheelTarget(
            "Bu dişli tekerlek kâğıdı kaydırır. Yapraklı parçaya bak.",
          ),
        ],
      },
      {
        say: "Bir iz oldu. Bu dişli tekerleğe çark denir. Dokun, kâğıt kaysın.",
        art: press(0, true),
        targets: [
          stampTarget("Damga aynı yere basar. Önce çarkı döndür."),
          wheelTarget(),
        ],
      },
      {
        say: "Yaprak kâğıtla kaydı. Boş yere bir yaprak daha bas.",
        art: press(1),
        targets: [
          stampTarget(),
          wheelTarget("Boş yer hazır. Şimdi damgaya dokun."),
        ],
      },
      {
        say: "İki iz oldu. Yeni bir iz için yer aç.",
        art: press(1, true),
        solo: true,
        targets: [
          stampTarget("Burada bir iz var. Kâğıdı kaydırırsan boş yer açılır."),
          wheelTarget(),
        ],
      },
      {
        say: "Boş yer açıldı. Bir iz daha yapmak için hangi parçaya dokunursun?",
        art: press(2),
        solo: true,
        targets: [
          stampTarget(),
          wheelTarget("Çark kâğıdı kaydırır. Hangi parça yaprak basıyordu?"),
        ],
      },
      {
        say: "Üç iz oldu. Sırada hangi iş var?",
        art: press(2, true),
        solo: true,
        targets: [
          stampTarget("Az önce damgayı bastık. Şimdi ona boş yer açalım."),
          wheelTarget(),
        ],
      },
      {
        say: "Aynı işleri aynı sırayla yaptın. Bas, kaydır. Bas, kaydır. Bas, kaydır.",
        art: press(3),
        targets: [],
      },
    ],
  },
  432: {
    title: "İki ipucu",
    steps: [
      {
        say: "Önce şekli seçelim. Yuvarlak parçayı bul.",
        art: tile(180, 154, false) + tile(420, 154, true),
        targets: [
          hit(
            180,
            154,
            "Kare",
            "Bu şeklin köşeleri var. Yuvarlakta köşe olmaz.",
            130,
            130,
          ),
          hit(420, 154, "Yuvarlak", "", 130, 130),
        ],
      },
      {
        say: "Yuvarlağın üstüne bir resim koyalım. Yaprağı seç.",
        art: tile(300, 80, true) + leaf(180, 226, 1.3) + bird(420, 226, 1.3),
        targets: [
          hit(180, 226, "Yaprak", "", 126, 124),
          hit(
            420,
            226,
            "Kuş",
            "Bu bir kuş. Ağacın dalında büyüyen yaprağı ara.",
            126,
            124,
          ),
        ],
      },
      {
        say: "İki ipucumuz var. Şekli yuvarlak, resmi yaprak. Parçayı bul.",
        art: clues([true, true]) + tile(300, 220, true, true),
        targets: [hit(300, 220, "Yapraklı yuvarlak", "", 140, 135)],
      },
      find(
        "Karıştırdım. Hem yuvarlak hem yapraklı olan hangisi?",
        [true, true],
        [
          [true, false],
          [false, true],
          [true, true],
        ],
      ),
      find(
        "Şimdi şekil değişti. Hem kare hem yapraklı olanı seç.",
        [false, true],
        [
          [false, true],
          [true, true],
          [false, false],
        ],
      ),
      find(
        "Bu kez resim değişti. Kare olsun, üstünde de kuş olsun.",
        [false, false],
        [
          [true, false],
          [false, false],
          [false, true],
        ],
      ),
      {
        say: "Kuşlu kareyi buldun. Seçtiğin parça iki ipucuna da uyuyor.",
        art: clues([false, false]) + tile(300, 222, false, false),
        targets: [],
      },
    ],
  },
  439: {
    title: "İki köprü, bir ışık",
    steps: [
      {
        say: "Telin iki yerinde boşluk var. Elmalı köprüyü indir.",
        art: circuit(false, false),
        targets: [
          left("Elmalı köprü"),
          right("Yapraklı köprü", "Bu köprüde yaprak var. Önce elmayı bul."),
        ],
      },
      {
        say: "Lamba hâlâ sönük. Öbür boşluğu da kapat.",
        art: circuit(true, false),
        targets: [
          left(
            "Elmalı köprü",
            "Elmalı köprü zaten aşağıda. Öteki boşluğa bak.",
          ),
          right("Yapraklı köprü"),
        ],
      },
      {
        say: "İki köprü de indi. Işık yandı. Sadece elmalı köprüyü kaldır.",
        art: circuit(true, true),
        targets: [
          left("Elmalı köprü"),
          right(
            "Yapraklı köprü",
            "Yaprağı şimdilik yerinde tut. Elmaya dokun.",
          ),
        ],
      },
      {
        say: "Tek bir boşluk ışığı söndürdü. Işığı yeniden yak.",
        art: circuit(false, true),
        solo: true,
        targets: [
          left("Elmalı köprü"),
          right(
            "Yapraklı köprü",
            "Burası birleşik. Elmalı köprünün altına bak.",
          ),
          lamp,
        ],
      },
      {
        say: "Işık yandı. Bu kez sadece yapraklı köprüyü kaldır.",
        art: circuit(true, true),
        targets: [
          left(
            "Elmalı köprü",
            "Elmayı denedik. Bu kez yapraklı olanı kaldıralım.",
          ),
          right("Yapraklı köprü"),
        ],
      },
      {
        say: "Yine söndü. Işığı yakmak için nereye dokunursun?",
        art: circuit(true, false),
        solo: true,
        targets: [
          left("Elmalı köprü", "Bu köprü zaten aşağıda. Boşluk nerede?"),
          right("Yapraklı köprü"),
          lamp,
        ],
      },
      {
        say: "Bu yolda tek köprü yetmiyor. İkisi de inince elektrik dolaşıyor.",
        art: circuit(true, true),
        targets: [],
      },
    ],
  },
};
