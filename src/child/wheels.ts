import {
  type Stories,
  hit,
  disk,
  line,
  box,
  at,
  dots,
  bird,
  leaf,
  stone,
  ink,
  cream,
  gold,
} from "./kit";

// A toy with three slots makes a carry visible before decimal notation.
// The small wheel counts loose stones. A slot on its neighbour holds a trio.
const trio = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    stone(0, -14, 0.59) +
      stone(-19, 13, 0.54) +
      stone(19, 13, 0.54) +
      line("M-36 4Q0 0 36 4", "#92522d", 8) +
      line("M-36 3Q0-1 36 3", "#ffcd6f", 4),
    s,
  );
const positions = [
  [0, -55],
  [48, 28],
  [-48, 28],
];
function wheel(x: number, y: number, n: number, large = false) {
  return at(
    x,
    y,
    disk(0, 7, 102, "#865034", ink) +
      disk(0, 0, 102, large ? "#328178" : "#ce6834", ink) +
      disk(0, 0, 93, "none", large ? "#9fdbb4" : "#ffb266", 3) +
      dots(3, (i) => {
        const [u, v] = positions[i];
        return (
          disk(u, v, 35, cream, ink) +
          (i < n ? (large ? trio(u, v, 0.75) : stone(u, v, 0.75)) : "")
        );
      }) +
      `<g transform="rotate(${120 * n})">` +
      line("M0-105V-87", ink, 14) +
      line("M0-105V-87", "#ffdf76", 7) +
      "</g>" +
      disk(0, 0, 11, gold, ink) +
      disk(-3, -3, 3, "#fff3b6"),
  );
}
const base =
  box(13, 28, 574, 264, "#e7b470", 26, "#764f32") +
  box(22, 38, 556, 243, "#f9d596", 23, "#764f32");
const fill = (n: number) => base + wheel(278, 158, n) + stone(478, 158, 1.17);
const pair = (n: number) =>
  base + wheel(162, 158, 1, true) + wheel(438, 158, n);
const add = hit(478, 158, "Taş", "", 155, 152);
const small = hit(438, 158, "Tek taşların çarkı", "", 218, 224);

// The same two landing places are available after either first spin.
function spinner(x: number, y: number, angle: number) {
  return at(
    x,
    y,
    disk(0, 5, 107, "#b26937", "#683c2d") +
      disk(0, 0, 107, "#fcbd5e", "#683c2d") +
      `<path d="M0-107a107 107 0 0 0 0 214Z" fill="#a7cf9b" stroke="#683c2d" stroke-width="3"/>` +
      disk(0, 0, 98, "none", cream, 3) +
      leaf(-59, 0, 0.86) +
      stone(59, 0, 0.86) +
      `<g transform="rotate(${angle})"><path d="M-9 19v-36h-9L0-38 18-17H9v36Z" fill="#ec6841" stroke="#6e3826" stroke-width="3" stroke-linejoin="round"/></g>` +
      disk(0, 0, 9, gold, ink),
  );
}
function trail(x: number, y: number, start: boolean, end?: boolean) {
  return at(
    x,
    y,
    box(-115, -55, 230, 110, "#fffaf0", 22, "#a77547") +
      line("M0-40v80", "#ad8758", 3) +
      (start ? leaf : stone)(-57, 0, 1) +
      (end === undefined
        ? disk(57, 0, 33, "#e7c99a", "#bc864c")
        : (end ? leaf : stone)(57, 0, 1)),
  );
}
const all =
  trail(157, 84, true, true) +
  trail(443, 84, true, false) +
  trail(157, 236, false, false) +
  trail(443, 236, false, true);
const top = (x: number, label: string, miss = "") =>
  hit(x, 84, label, miss, 236, 119);
const below = (x: number, label: string, miss = "") =>
  hit(x, 236, label, miss, 236, 119);
const bothLeaves = "Bu ikisi de yaprak.";
const bothStones = "Burada iki taş var.";

// Each bell marks the same interval. Each gap on both tracks is equally long.
const bell = at(
  74,
  160,
  `<path d="M-4-29C-20-29-22-13-22 1L-33 19Q0 27 33 19L22 1C22-13 20-29 4-29" fill="#ffbc49" stroke="#62371f" stroke-width="4" stroke-linejoin="round"/>` +
    disk(0, -30, 6, "#ffbc49", "#62371f") +
    disk(0, 23, 7, "#9b5829", "#62371f") +
    line("M-35-9l-10-6M35-9l10-6M-34 5l-11 4M34 5l11 4", "#b6592f", 5) +
    line("M-12-2Q-12-12-6-16", "#ffea9c", 5),
  1.12,
);
function lane(y: number, n: number) {
  const x = 168 + n * 122;
  return (
    line(`M168 ${y + 40}h366`, "#bd955d", 9) +
    dots(4, (i) => disk(168 + 122 * i, y + 40, 10, "#ffe3a4", "#8c603a")) +
    dots(n, (i) =>
      line(`M${168 + i * 122} ${y + 40}q61-66 122 0`, "#287e72", 7),
    ) +
    bird(x, y - 8, 1.24)
  );
}
const ring = hit(74, 160, "Çan", "", 132, 138);
const flight = (n: number, m: number) => bell + lane(77, n) + lane(228, m);
const slower = "Bu kuş daha az yol aldı. Ötekinin izine bak.";
const landing = (n: number, y: number, label: string, miss = "") =>
  hit(168 + n * 122, y, label, miss, 126, 128);

export const wheels: Stories = {
  416: {
    title: "Taş sayan tekerlek",
    steps: [
      {
        say: "Bu yuvarlak parça dönüyor. Adı çark. Dokun, çevirelim.",
        art: at(
          300,
          160,
          '<g transform="rotate(-45)">' + wheel(0, 0, 0) + "</g>",
        ),
        targets: [hit(300, 160, "Çark", "", 232, 230)],
      },
      {
        say: "Çarkta üç boş yer var. Taşa dokun, birini doldur.",
        art: fill(0),
        targets: [add],
      },
      {
        say: "Bir taş yerini buldu. Yanına bir tane daha ekle.",
        art: fill(1),
        targets: [add],
      },
      { say: "İki taş oldu. Son taşı da koy.", art: fill(2), targets: [add] },
      {
        say: "Çark doldu. Üç taşa birlikte bir yer açalım. Boş çarka dokun.",
        art: base + wheel(162, 158, 0, true) + wheel(438, 158, 3),
        targets: [
          hit(162, 158, "Boş çark", "", 218, 224),
          hit(
            438,
            158,
            "Dolu çark",
            "Burada boş yer kalmadı. Öteki çark boş.",
            218,
            224,
          ),
        ],
      },
      {
        say: "Üç taş birlikte öbür çarka geçti. Tek taşların yeri neresi?",
        art: pair(0),
        targets: [
          hit(
            162,
            158,
            "Demet çarkı",
            "Bu çark üç taşı birlikte tutuyor. Tek taşlar nerede duruyordu?",
            218,
            224,
          ),
          small,
        ],
        solo: true,
      },
      {
        say: "Bir çark demeti tutuyor. Öteki yeniden tek tek taş sayıyor.",
        art: pair(1),
        targets: [],
      },
    ],
  },
  417: {
    title: "Önce ne çıktı?",
    steps: [
      {
        say: "Burada bir yaprak, bir taş var. Ortaya dokun, dönsün.",
        art: spinner(300, 160, 0),
        targets: [hit(300, 160, "Çark", "", 224, 224)],
      },
      {
        say: "Sivri uç yaprağı gösteriyor. Yaprağa dokun.",
        art: spinner(300, 160, -90),
        targets: [
          hit(241, 160, "Yaprak", "", 111, 120),
          hit(359, 160, "Taş", "Sivri uç öbür tarafa bakıyor.", 111, 120),
        ],
      },
      {
        say: "İlk çıkan yaprağı buraya çizdik. Çarkı bir daha çevir.",
        art: spinner(150, 160, -90) + trail(442, 160, true),
        targets: [hit(150, 160, "Çark", "", 224, 224)],
      },
      {
        say: "Bu kez taş çıktı. Taşın resmini boş yere koy.",
        art: spinner(150, 160, 90) + trail(442, 160, true),
        targets: [
          hit(499, 160, "Boş yer", "", 113, 115),
          hit(209, 160, "Taş", "", 105, 105),
          hit(
            385,
            160,
            "Yaprak",
            "İlk yaprağı orada tutalım. Yanı boş.",
            106,
            115,
          ),
        ],
      },
      {
        say: "Önce yaprak, sonra taş. İlk çıkan yaprağa dokun.",
        art: trail(300, 160, true, false),
        targets: [
          hit(243, 160, "İlk çıkan", "", 110, 114),
          hit(
            357,
            160,
            "Son çıkan",
            "İkinci kez çevirince taş çıkmıştı.",
            110,
            114,
          ),
        ],
      },
      {
        say: "Başka neler çıkabilirdi? Önce taş, sonra yaprak olanı bul.",
        art: all,
        targets: [
          top(157, "İki yaprak", bothLeaves),
          top(
            443,
            "Yaprak ve taş",
            "Burada önce yaprak çıktı. Önce taş olanı ara.",
          ),
          below(157, "İki taş", bothStones),
          below(443, "Taş ve yaprak"),
        ],
        solo: true,
      },
      {
        say: "Peki hiç yaprak çıkmasaydı hangi resim olurdu?",
        art: all,
        targets: [
          top(157, "İki yaprak", bothLeaves),
          top(443, "Yaprak ve taş", "İlk çıkan yaprak. İki taş ara."),
          below(157, "İki taş"),
          below(443, "Taş ve yaprak", "İkinci çıkan yaprak. İki taş ara."),
        ],
        solo: true,
      },
      {
        say: "Bir tek burada yaprak yok. Öteki resimlerin hepsinde yaprak var.",
        art: all + box(33, 171, 248, 130, "none", 24, "#265d54"),
        targets: [],
      },
    ],
  },
  418: {
    title: "Kuşların yolu",
    steps: [
      {
        say: "Bu bir çan. Dokun, kuş yola çıksın.",
        art: bell + lane(160, 0),
        targets: [ring],
      },
      {
        say: "Bir noktadan yanındakine kadar bir adım diyelim. Kuşun izine dokun.",
        art: bell + lane(160, 1),
        targets: [hit(229, 183, "İlk aralık", "", 123, 105)],
      },
      {
        say: "Bu kez iki adım gitsin. Çana dokun.",
        art: bell + lane(160, 1),
        targets: [ring],
      },
      {
        say: "Bir adım, sonra iki adım. Toplam üç adım. Kuş nerede?",
        art: bell + lane(160, 3),
        targets: [landing(3, 160, "Kuşun vardığı yer")],
      },
      {
        say: "İki kuş da ilk noktada. Çana dokun, birlikte başlasınlar.",
        art: flight(0, 0),
        targets: [ring],
      },
      {
        say: "Çın! Birlikte durdular. Hangisi daha çok yol aldı?",
        art: flight(1, 2),
        targets: [
          landing(1, 77, "Bir adım", slower),
          landing(2, 228, "İki adım"),
        ],
        solo: true,
      },
      {
        say: "İlk noktadan yine uçtular. Aynı sürede daha uzağa giden daha hızlı. Kim?",
        art: flight(3, 1),
        targets: [
          landing(3, 77, "Üç adım"),
          landing(1, 228, "Bir adım", slower),
        ],
        solo: true,
      },
      {
        say: "Biri bir adım gitti. Öteki aynı sürede üç adım gitti. Daha hızlıydı.",
        art: flight(3, 1),
        targets: [],
      },
    ],
  },
};
