import {
  type Stories,
  hit,
  at,
  disk,
  box,
  line,
  leaf,
  stone,
  apple,
  dots,
  ink,
  teal,
  red,
  gold,
  cream,
} from "./kit";
import { stick, bundle } from "./memory";

// The same two sizes reappear on a new material. Swap their positions so
// watching the repeating pair matters more than memorising a touch location.
const bead =
  disk(0, 4, 37, "#12564d", ink) +
  disk(0, 0, 37, teal, ink) +
  line("M-24 -11Q-18 -25 -3 -26", "#a5e7ca", 7) +
  line("M6 25Q23 20 25 5", "#14625d", 5) +
  disk(0, 0, 7, cream, ink);
const tile = (x: number, y: number, w = 152, h = 130) =>
  box(x - w / 2, y - h / 2 + 5, w, h, "#dbb37f", 24) +
  box(x - w / 2, y - h / 2, w, h, "#fffcf1", 24, "#a27145");

function pattern(length: number, smallFirst = false, leaves = false) {
  const piece = (x: number, y: number, small: boolean, scale = 1) =>
    leaves
      ? leaf(x, y, scale * (small ? 0.55 : 1))
      : at(x, y, bead, scale * (small ? 0.55 : 1));
  const row = (n: number, y: number) => {
    return (
      (leaves
        ? ""
        : line(`M26 ${y}H574`, "#8a5031", 8) +
          disk(28, y, 10, gold, ink) +
          disk(572, y, 10, gold, ink)) +
      dots(n, (i) => piece(75 + i * 90, y, i % 2 === 1))
    );
  };
  if (length === 6) return row(length, 86);
  const choice = (x: number, small: boolean) =>
    tile(x, 228) + piece(x, 228, small, 1.27);
  return (
    row(length, 79) +
    `<circle cx="${75 + length * 90}" cy="79" r="42" stroke="#845235" stroke-width="4" stroke-dasharray="6 7" fill="${cream}"/>` +
    choice(195, smallFirst) +
    choice(405, !smallFirst)
  );
}

function pick(big: boolean, smallFirst = false, leaves = false) {
  const object = leaves ? "yaprak" : "boncuk";
  return [195, 405].map((x, i) => {
    const small = (i === 0) === smallFirst;
    const miss =
      small === big
        ? small
          ? "Bu küçük. Küçükten sonra büyük geliyor."
          : "Bu büyük. Büyükten sonra küçük geliyor."
        : "";
    return hit(x, 228, (small ? "Küçük " : "Büyük ") + object, miss, 152, 130);
  });
}

const flower = (x: number, y: number) =>
  at(
    x,
    y,
    dots(
      6,
      (i) =>
        `<g transform="rotate(${60 * i})">${disk(0, -21, 14, "#ed8066", ink, 2.5)}</g>`,
    ) +
      disk(0, 0, 16, gold, ink) +
      disk(-4, -4, 5, cream),
  );
const turtle =
  `<g fill="#80b76b" stroke="${ink}" stroke-width="3">
     <ellipse cx="-24" cy="-25" rx="10" ry="14"/>
     <ellipse cx="-24" cy="25" rx="10" ry="14"/>
     <ellipse cx="15" cy="-24" rx="12" ry="16"/>
     <ellipse cx="15" cy="24" rx="12" ry="16"/>
     <path d="M-32 -7L-49 0L-32 8Z"/>
     <ellipse cx="34" cy="0" rx="21" ry="19"/>
   </g>` +
  disk(40, -8, 4, ink) +
  disk(40, 8, 4, ink) +
  disk(-6, 0, 34, teal, ink) +
  line(
    "M-24 0l9 -16h18l9 16-9 16h-18zM-24 0h-13M12 0h13M-15 -16l-7 -11M3 -16l7 -11M-15 16l-7 11M3 16l7 11",
    "#bfdf8e",
    3.5,
  );
const paw =
  disk(0, 7, 12, teal) +
  disk(-12, -7, 5, teal) +
  disk(0, -13, 5, teal) +
  disk(12, -7, 5, teal);
const walk = at(-17, 16, paw, 1.13) + at(17, -16, paw, 1.13);
const turn = line("M22 31V-2Q22 -18 4 -18H-30L-10 -35M-30 -18L-10 0", red, 10);
const onWalk = hit(510, 85, "Ayak izleri", "", 138, 118);
const onTurn = hit(510, 230, "Kıvrık ok", "", 138, 118);

function path(
  position: "start" | "apple" | "flower",
  turned: boolean,
  cards: "walk" | "turn" | "both" | "none",
) {
  const x = position === "apple" ? 270 : 104,
    y = position === "flower" ? 144 : 235;
  const turf =
    box(16, 12, 399, 296, "#cee0a2", 42, "#759450") +
    line("M104 56V235H362", "#fff2c8", 94) +
    line("M104 56V235H362", "#e7c88a", 4) +
    line(
      "M238 64l8 16 3-23M254 79l9-11M340 126l-8-16m10 17l5-21",
      "#7e9d56",
      5,
    ) +
    flower(104, 55) +
    apple(363, 235, 0.9);
  return (
    turf +
    (position !== "start"
      ? disk(104, 235, 11, "#97744e") + line(`M104 235L${x} ${y}`, "#97744e", 6)
      : "") +
    at(x, y, `<g transform="rotate(${turned ? -90 : 0})">${turtle}</g>`) +
    (cards === "walk" || cards === "both"
      ? tile(510, 85, 138, 118) + at(510, 85, walk)
      : "") +
    (cards === "turn" || cards === "both"
      ? tile(510, 230, 138, 118) + at(510, 230, turn)
      : "")
  );
}

function comparePaths(turnFirst: boolean) {
  const card = (x: number, sign: string) =>
    tile(x, 263, 96, 81) + at(x, 263, sign, 0.8);
  return at(
    turnFirst ? 305 : 5,
    0,
    at(0, 0, path(turnFirst ? "flower" : "apple", true, "none"), 0.68) +
      card(86, turnFirst ? turn : walk) +
      card(205, turnFirst ? walk : turn),
  );
}

export const orders: Stories = {
  394: {
    title: "Bir büyük, bir küçük",
    steps: [
      {
        say: "İpe boncuk dizelim. Büyük boncuğa dokun.",
        art: pattern(0),
        targets: [
          hit(195, 228, "Büyük boncuk", "", 152, 130),
          hit(
            405,
            228,
            "Küçük boncuk",
            "Bu küçük. Daha büyük olanı bul.",
            152,
            130,
          ),
        ],
      },
      {
        say: "Büyük boncuk ipe geçti. Şimdi küçüğe dokun.",
        art: pattern(1),
        targets: pick(false),
      },
      {
        say: "Bir büyük, bir küçük. Yine baştaki gibi başlayalım.",
        art: pattern(2),
        targets: pick(true),
      },
      {
        say: "Büyükten sonra hangisi geliyor?",
        art: pattern(3, true),
        targets: pick(false, true),
        solo: true,
      },
      {
        say: "Bir büyük, bir küçük. Bir büyük, bir küçük. Sıra hangisinde?",
        art: pattern(4),
        targets: pick(true),
        solo: true,
      },
      {
        say: "Son boncuğu da sen seç.",
        art: pattern(5),
        targets: pick(false),
        solo: true,
      },
      {
        say: "İp doldu. Şimdi yaprağa dokun, yaprakları da böyle dizelim.",
        art: pattern(6) + leaf(300, 224, 1.61),
        targets: [hit(300, 224, "Yaprak", "", 140, 140)],
      },
      {
        say: "Yapraklara bak. Büyük, küçük. Büyük, küçük. Büyük. Şimdi hangisi?",
        art: pattern(5, true, true),
        targets: pick(false, true, true),
        solo: true,
      },
      {
        say: "Boncuklar da yapraklar da aynı sırada. Bir büyük, bir küçük.",
        art:
          pattern(6) +
          dots(6, (i) => leaf(75 + 90 * i, 220, i % 2 === 0 ? 1 : 0.55)),
        targets: [],
      },
    ],
  },
  395: {
    title: "Kaplumbağanın yolu",
    steps: [
      {
        say: "Kaplumbağa elmaya bakıyor. Ayak izlerine dokun, yürüsün.",
        art: path("start", false, "walk"),
        targets: [onWalk],
      },
      {
        say: "Elmaya yürüdü. Kıvrık oka dokun, yerinde dönsün.",
        art: path("apple", false, "turn"),
        targets: [onTurn],
      },
      {
        say: "Burnu döndü. Yanında ne var? Dokun, göster.",
        art: path("apple", true, "none"),
        targets: [
          hit(363, 235, "Elma"),
          hit(104, 55, "Çiçek", "Çiçek uzakta. Kaplumbağa olduğu yerde döndü."),
        ],
        solo: true,
      },
      {
        say: "Elmanın yanında kaldı. Yine başa geldik. Bu kez önce döndürelim.",
        art: path("start", false, "both"),
        targets: [
          onTurn,
          hit(
            510,
            85,
            "Ayak izleri",
            "İzler yürütür. Önce dönmesi için kıvrık oka dokun.",
            138,
            118,
          ),
        ],
      },
      {
        say: "Burnu şimdi nereye bakıyor? Yürüyünce gideceği yere dokun.",
        art: path("start", true, "none"),
        targets: [
          hit(104, 55, "Çiçek"),
          hit(
            363,
            235,
            "Elma",
            "Kaplumbağa döndü. Şimdi burnunun önünde ne var?",
          ),
        ],
        solo: true,
      },
      {
        say: "Çiçeğe bakıyor. Ayak izlerine dokun, yürüsün.",
        art: path("start", true, "walk"),
        targets: [onWalk],
      },
      {
        say: "Önce dönünce çiçeğe vardı. Kaplumbağaya dokun, başa gelsin.",
        art: path("flower", true, "none"),
        targets: [hit(104, 144, "Kaplumbağa")],
      },
      {
        say: "Şimdi elmaya gitsin. Önce hangi resme dokunursun?",
        art: path("start", false, "both"),
        targets: [
          onWalk,
          hit(
            510,
            230,
            "Kıvrık ok",
            "Önce dönünce çiçeğe gitmişti. Önce yürütmeyi dene.",
            138,
            118,
          ),
        ],
        solo: true,
      },
      {
        say: "Önce yürüyünce elmaya vardı. Önce dönünce çiçeğe vardı.",
        art: comparePaths(false) + comparePaths(true),
        targets: [],
      },
    ],
  },
  396: {
    title: "İki çubuk, bir demet",
    steps: [
      {
        say: "İki çubuğun altında bir ip var. İpe dokun.",
        art: carry(0),
        targets: [hit(154, 86, "İp", "", 242, 138)],
      },
      {
        say: "İki çubuğu bağladın. Bir demet oldu. Demete dokun.",
        art: carry(1),
        targets: [hit(154, 86, "İki çubuklu demet", "", 144, 138)],
      },
      {
        say: "İki çubuk birlikte tepsiye gitti. Tek kalana dokun.",
        art: carry(2),
        targets: [
          hit(154, 234, "Tek çubuk", "", 120, 138),
          hit(
            449,
            86,
            "Demet",
            "Demet tepside. Dışarıda kalan çubuğu bul.",
            144,
            138,
          ),
        ],
        solo: true,
      },
      {
        say: "Üçü de tepside. Hangileri birlikte geldi? Dokun, göster.",
        art: carry(3),
        targets: [
          hit(449, 86, "Demet", "", 144, 138),
          hit(
            449,
            234,
            "Tek çubuk",
            "Bu çubuk tek başına geldi. İpe bak.",
            120,
            138,
          ),
        ],
        solo: true,
      },
      {
        say: "Demetin ipini açınca kaç çubuk çıkar? Resmini seç.",
        art: carry(4),
        targets: [
          hit(
            154,
            86,
            "Bir çubuk",
            "Bu tek bir çubuk. İpin içindekilere bak.",
            196,
            128,
          ),
          hit(154, 234, "İki çubuk", "", 196, 128),
        ],
        solo: true,
      },
      {
        say: "Demetten iki çubuk çıktı. Tek çubuğa dokun, yanlarına gelsin.",
        art: carry(5),
        targets: [hit(449, 234, "Tek çubuk", "", 120, 138)],
      },
      {
        say: "Bir, iki, üç! Bağı açtık. Hâlâ üç çubuğumuz var.",
        art: carry(6),
        targets: [],
      },
    ],
  },
  397: {
    title: "Taşları nasıl hatırlarız?",
    steps: [
      {
        say: "Taşları saklayacağız. Unutmamak için bu taşa dokun.",
        art: memory(0),
        targets: [hit(197, 60, "İlk taş", "", 144, 110)],
      },
      {
        say: "Taşın altında bir çizgi oldu. Öteki taşa da dokun.",
        art: memory(1),
        targets: [
          hit(
            197,
            60,
            "Çizgisi olan taş",
            "Bu taşın çizgisi var. Çizgisi olmayanı bul.",
            144,
            110,
          ),
          hit(403, 60, "İkinci taş", "", 144, 110),
        ],
      },
      {
        say: "Her taşın bir çizgisi var. Tepsiye dokun, üstünü örtelim.",
        art: memory(2),
        targets: [hit(300, 60, "Taşların tepsisi", "", 408, 110)],
      },
      {
        say: "Taşlar gizlendi. Çizgiler kaldı. Bu çizgiye dokun.",
        art: memory(3),
        targets: [hit(197, 160, "İlk çizgi", "", 144, 116)],
      },
      {
        say: "Çizginin altına bir taş geldi. Boşta kalan çizgiye dokun.",
        art: memory(4),
        targets: [
          hit(
            197,
            160,
            "Taşı olan çizgi",
            "Bu çizginin taşı var. Diğer çizgiye dokun.",
            144,
            116,
          ),
          hit(403, 160, "Boşta kalan çizgi", "", 144, 116),
        ],
        solo: true,
      },
      {
        say: "Her çizginin altına bir taş koyduk. Örtüyü açıp bakalım.",
        art: memory(5),
        targets: [hit(300, 60, "Örtü", "", 408, 110)],
      },
      {
        say: "İki taş burada, iki taş da orada. Yeni oyun için bir tepsiye dokun.",
        art: memory(6),
        targets: [
          hit(300, 60, "Üstteki tepsi", "", 408, 110),
          hit(300, 258, "Alttaki tepsi", "", 408, 110),
        ],
      },
      {
        say: "Bu kez örtünün altında kaç taş var? Çizgilere bakıp resmini seç.",
        art: memory(7),
        targets: [
          hit(158, 252, "Üç taş", "", 246, 106),
          hit(
            442,
            252,
            "İki taş",
            "Bir çizgi açıkta kalır. Her çizgi için bir taş bul.",
            246,
            106,
          ),
        ],
        solo: true,
      },
      {
        say: "Üç çizgi, üç taş! Örtüyü açmadan çizgilere bakıp buldun.",
        art: memory(8),
        targets: [],
      },
    ],
  },
};

function tray(x: number, y: number, w: number, h: number) {
  return (
    box(x, y + 5, w, h, "#a35a34", 27, ink) +
    box(x, y, w, h, "#f0ad59", 27, ink) +
    box(x + 10, y + 10, w - 20, h - 20, "#ffe0a9", 18, "#bc7540")
  );
}

function carry(step: number) {
  const loose = (x: number, y: number, s = 1.25) =>
    stick(x - 38, y, s) + stick(x + 38, y, s);
  if (step === 4)
    return (
      tile(154, 86, 196, 128) +
      stick(154, 86) +
      tile(154, 234, 196, 128) +
      loose(154, 234, 1) +
      bundle(449, 160, 2.1, 2)
    );
  if (step === 6)
    return (
      tray(89, 25, 422, 260) + dots(3, (i) => stick(190 + 110 * i, 155, 1.85))
    );
  const pair =
    step === 0
      ? line("M46 84q15 -9 29 0t35 1h87q25 8 39 1t26-3", "#184639", 19) +
        line("M46 84q15 -9 29 0t35 1h87q25 8 39 1t26-3", teal, 13) +
        loose(154, 86)
      : step === 5
        ? loose(449, 86)
        : bundle(step === 1 ? 154 : 449, 86, 1.24, 2);
  return tray(319, 9, 260, 297) + pair + stick(step < 3 ? 154 : 449, 234, 1.23);
}

function memory(step: number) {
  const count = step >= 7 ? 3 : 2;
  const x = (i: number) => (count === 3 ? 177 + 123 * i : 197 + 206 * i);
  const covered = (step >= 3 && step <= 5) || step === 7;
  const cloth =
    box(89, 8, 422, 102, "#b7533c", 18, ink) +
    dots(2, (i) =>
      line(`M100 ${i ? 76 : 28}` + "l25 16 25 -16".repeat(8), "#ffdc90", 6),
    );
  const top = covered
    ? cloth
    : tray(94, 8, 412, 98) + dots(count, (i) => stone(x(i), 56, 1.1));
  const marks = dots(Math.min(step, count), (i) =>
    line(`M${x(i) + 6} 136l-12 44`, "#73402e", 13),
  );
  const choices = [158, 442]
    .map(
      (cx, i) =>
        tile(cx, 252, 246, 106) +
        dots(3 - i, (j) => stone(cx + (j - 1 + i / 2) * 72, 252, 0.83)),
    )
    .join("");
  const copy =
    tray(94, 208, 412, 98) +
    dots(Math.min(count, step - 3), (i) => stone(x(i), 256, 1.1));
  return top + marks + (step === 7 ? choices : step >= 3 ? copy : "");
}
