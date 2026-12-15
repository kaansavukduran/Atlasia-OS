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
  grain,
  dots,
  cream,
} from "./kit";

// Each stick has the same length. Wrapping the three leaves all of them in view.
const rod = `<rect x="-10" y="-47" width="20" height="94" rx="6" stroke="#704023" stroke-width="3" fill="#d9954c"/>
<path d="M-4 -39V37" stroke="#ffcd7a" stroke-width="5" stroke-linecap="round"/>
<path d="M4 -30V-15M6 14V26" stroke="#af6637" stroke-width="3" stroke-linecap="round"/>`;
const band = `<rect x="-45" y="-11" width="90" height="22" rx="7" fill="#227c71" stroke="#194d47" stroke-width="3"/>
<path d="M-37 -4H37" stroke="#7fcdad" stroke-width="4" stroke-linecap="round"/>
<path d="M-4 6L-16 25L-6 22L0 31L4 11L14 26L19 18L27 18L5 4Z" fill="#419883" stroke="#194d47" stroke-width="3" stroke-linejoin="round"/>
<circle r="11" fill="#54aa94" stroke="#194d47" stroke-width="3"/>`;

export const stick = (x: number, y: number, scale = 1) => at(x, y, rod, scale);
const sticks = (x: number, y: number, n: number, gap = 30) =>
  dots(n, (i) => stick(x + (i - (n - 1) / 2) * gap, y));
export const bundle = (x: number, y: number, scale = 1, n: 2 | 3 = 3) =>
  at(
    x,
    y,
    sticks(0, 0, n) +
      (n === 2 ? '<g transform="scale(.66 1)">' + band + "</g>" : band),
    scale,
  );

const shadow = (x: number, y: number, w: number) =>
  `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="7" fill="#80461e" opacity=".16"/>`;
const slab = (x: number, y: number, w: number, h: number, dry = false) =>
  at(
    x,
    y,
    shadow(0, h / 2 + 5, w * 0.45) +
      box(
        -w / 2,
        -h / 2 + 6,
        w,
        h,
        dry ? "#a1764f" : "#a55b38",
        24,
        "#6c402d",
      ) +
      box(-w / 2, -h / 2, w, h, dry ? "#e5b978" : "#e79b65", 24, "#77432e") +
      line(
        `M${-w / 2 + 10} ${-h / 2 + 32} q0 -22 19 -22 h${w / 2}`,
        "#ffdc9c",
        4,
      ) +
      line(`M${w / 2 - 13} ${h / 2 - 25} l-4 6 m-10 4h-5`, "#a9613f", 4),
  );
const marks = (x: number, y: number, n: number) =>
  dots(n, (i) =>
    at(
      x + (i - (n - 1) / 2) * 34,
      y,
      line("M8 -22L-4 26", "#ffcc8d", 12) + line("M6 -24L-6 24", "#683d2e", 11),
    ),
  );
const record = (
  x: number,
  y: number,
  n: number,
  stamp?: typeof apple,
  dry = false,
) =>
  slab(x, y, 236, 108, dry) +
  (stamp
    ? stamp(x - 59, y, 0.82)
    : `<circle cx="${x - 59}" cy="${y}" r="33" fill="none" stroke="#8a4726" stroke-width="3" stroke-dasharray="6 6"/>`) +
  marks(x + 42, y, n);
const produce = (x: number, y: number, n: number, draw: typeof apple) =>
  dots(n, (i) => {
    const u = x + (i - (n - 1) / 2) * 108;
    return shadow(u, y + 44, 40) + draw(u, y, 1.1);
  });
const harvest = (stage: number) => {
  const row = stage < 3 ? 160 : 85;
  return (
    (stage === 1 ? produce(86, row, 1, apple) : produce(140, row, 2, apple)) +
    record(438, row, Math.min(stage - 1, 2), stage >= 5 ? apple : undefined) +
    (stage < 3
      ? ""
      : produce(140, 229, 2, grain) + record(438, 229, stage < 4 ? 0 : 2))
  );
};
const appleNote = hit(150, 160, "Elma resmi ve iki çizgi", "", 244, 122);
const grainNote = hit(
  450,
  160,
  "Başak resmi ve iki çizgi",
  "Burada bir başak resmi var. Elmanın resmini ara.",
  244,
  122,
);

// The mark names a single bag. Its contents can only leave it once.
const sun =
  disk(0, 0, 20, "#ffb940", "#884321", 4) +
  dots(
    8,
    (i) =>
      `<g transform="rotate(${45 * i})">${line("M0 -30v-8", "#aa511b", 5)}</g>`,
  );
const sack = (x: number, green: boolean, open: boolean) =>
  at(
    x,
    103,
    shadow(0, 55, 67) +
      `<path d="M-43-55Q-91 9-55 44Q-39 58 0 56T54 44Q92 10 43-55Z" fill="#ca894d" stroke="#68412c" stroke-width="4"/>
  <path d="M-34-46Q-71 5-49 34Q-29 55 25 43Q65 33 55 3L36-46Z" fill="#f5c879"/>
  <path d="M-50 -6q-7 17 2 27" stroke="#fff0bf" stroke-width="5" fill="none" stroke-linecap="round"/>` +
      (open
        ? `<ellipse cy="-53" rx="49" ry="16" fill="#3e3027" stroke="#764629" stroke-width="4"/>
    <ellipse cy="-54" rx="48" ry="14" fill="none" stroke="#ffd98e" stroke-width="5"/>`
        : `<path d="M-44 -51L-19 -60L-31 -84L-8 -78L4 -88L24 -84L18 -59L44 -51" fill="#edba6e" stroke="#68412c" stroke-linejoin="round" stroke-width="4"/>` +
          line("M-21-60Q1-54 22-60", "#744530", 12) +
          line("M-21-61Q1-55 22-61", "#f8e8be", 5)) +
      disk(0, 3, 39, cream, "#925c38", 3) +
      (green ? leaf(0, 3, 0.76) : at(0, 3, sun, 0.85)),
  );
const dish = (x: number, y: number, n: number) =>
  at(
    x,
    y,
    shadow(0, 43, 102) +
      `<path d="M-109-24Q-99 46 0 44T109-24Z" fill="#c66441" stroke="#773e31" stroke-width="4"/>
  <ellipse cy="-24" rx="109" ry="23" fill="#f6a266" stroke="#773e31" stroke-width="4"/>
  <ellipse cy="-24" rx="98" ry="15" fill="#813c2d"/>` +
      line("M-88 2Q0 39 88 2", "#ffd694", 7) +
      dots(n, (i) => stone((i - (n - 1) / 2) * 63, -39, 0.75)),
  );
const bagScene = (step: number) =>
  sack(117, false, step >= 2) +
  (step >= 4 ? sack(483, true, step >= 5) : "") +
  (step === 2 || step === 5 ? stone(300, 90, 1.23) : "") +
  dish(300, 251, step < 3 ? 0 : step < 6 ? 1 : 2);
const touchSun = hit(117, 92, "Güneşli torba", "", 157, 159);
const touchStone = hit(300, 90, "Torbanın taşı", "", 120, 126);
const touchLeaf = hit(483, 92, "Yapraklı torba", "", 157, 159);
const emptyBag = hit(
  117,
  92,
  "Güneşli torba",
  "Bu torba boş. Yapraklı torbaya bakalım.",
  157,
  159,
);

const fingertip =
  `<ellipse rx="39" ry="50" fill="#ffcc8d" cy="4"/>
   <ellipse rx="38" ry="50" fill="#925434"/>
   <ellipse rx="34" ry="45" fill="#b16a41" cy="3"/>` +
  dots(3, (i) =>
    at(
      0,
      5,
      line("M-24 17 C-37-39 33-46 25 2 Q21 22 2 25", "#773e28", 3),
      1 - i * 0.27,
    ),
  );
const clay = (pressed: boolean, hasLine: boolean) =>
  slab(230, 156, 336, 198) +
  (pressed ? at(172, 155, fingertip) : "") +
  (hasLine ? at(313, 155, marks(0, 0, 1), 1.58) : "");
const tablet = (n: number) =>
  slab(180, 155, 286, 158) + grain(111, 155, 1.16) + marks(229, 155, n);
const stylus = at(463, 235, `<g transform="rotate(31)">${rod}</g>`, 1.27);
const grainChoice = (x: number, n: number) =>
  box(x - 117, 157, 234, 130, "#fffdf4", 22, "#bd8b52") +
  produce(x, 222, n, grain);
const touchStylus = hit(463, 235, "Çubuk", "", 122, 138);
const feeds = (n: number) =>
  tablet(n - 1) + produce(463, 92, n, grain) + stylus;

// The posts and the sticks are drawn from the same measurements.
// A stick reaches from -47 to +47 along its long axis.
const path =
  `<path d="M112 44H488V100H112Z" fill="#edc381" stroke="#ad7443" stroke-width="3"/>
<path d="M127 31l8-9m-8 9-7-5M461 116l9-7m-9 7-7-7" fill="none" stroke="#548369" stroke-linecap="round" stroke-width="5"/>` +
  dots(2, (i) =>
    at(
      103 + 394 * i,
      67,
      box(-9, -47, 18, 104, "#806049", 5, "#53372b") +
        disk(0, -40, 14, "#dd7147", "#75391f", 4),
    ),
  );
const tray = (grouped: boolean) =>
  (grouped
    ? box(52, 46, 246, 222, "#f8deb0", 22, "#985d33") +
      box(303, 46, 246, 222, "#f8deb0", 22, "#985d33")
    : "") +
  bundle(175, 157, 1.5) +
  stick(426, 157, 1.5);
const laid = (x: number, y: number, s: number) =>
  at(x, y, `<g transform="rotate(90)">${rod}</g>`, s);
const measured = (n: number) =>
  path + dots(n, (i) => laid(206 + 188 * i, 72, 2));
const measureChoice = (x: number, n: number) =>
  box(x - 117, 147, 234, 150, "#fffdf4", 22, "#bd8b52") + sticks(x, 222, n, 54);

// Every loaf uses the same width and markings, including the unequal pieces.
const slice = (x: number, y: number, w: number) =>
  at(
    x,
    y,
    box(-w / 2, -32, w, 72, "#bf6f32", 14, "#793f27") +
      box(-w / 2, -38, w, 66, "#efab50", 14, "#793f27") +
      line(`M${-w / 2 + 10} -20 q0 -9 12 -9 h${w / 3}`, "#ffdd8d", 6) +
      dots(w / 50, (i) =>
        line(`M${-w / 2 + 28 + i * 50} -5 l-5 9`, "#a25b30", 5),
      ),
  );
const loaf = slice(300, 234, 300);
const friends = (n: number, given: number, split = true) =>
  (split && n === 3 ? box(28, 209, 544, 94, "#c8dfc4", 30, "#2c6c5d") : "") +
  dots(n, (i) => {
    const x = 300 + (i - (n - 1) / 2) * 192;
    return (
      (split && n === 3 && given < 2 && i === given
        ? disk(x, 76, 60, "#ffe793", "#bb7a2c", 4)
        : "") +
      shadow(x, 124, 59) +
      bird(x, 76, 1.12) +
      (split ? slice(x, i < given ? 159 : 254, 300 / n) : "")
    );
  }) +
  (split ? "" : loaf);

const touchBread = hit(300, 235, "Bütün ekmek", "", 312, 109);
const pairs = (x: number, a: number) =>
  box(x - 132, 66, 264, 186, "#fffdf4", 23, "#b4824a") +
  at(
    x,
    158,
    slice(-161 + a / 2, 0, a) + slice(161 - (300 - a) / 2, 0, 300 - a),
    0.72,
  );
const birdChoice = (x: number, label: string) =>
  hit(x, 76, label, "", 130, 126);
const hasBread = (x: number, label: string) =>
  hit(
    x,
    76,
    label,
    "Bu kuş ekmeğini aldı. Önünde ekmek olmayan kuşu bul.",
    130,
    126,
  );

export const memory: Stories = {
  398: {
    title: "Elma mı, başak mı?",
    steps: [
      {
        say: "Bir elma var. Elmaya dokun, yanına bir çizgi koyalım.",
        art: harvest(1),
        targets: [hit(86, 160, "Elma")],
      },
      {
        say: "Bir elma, bir çizgi. Yeni gelen elmaya da dokun.",
        art: harvest(2),
        targets: [
          hit(
            86,
            160,
            "Önceki elma",
            "Bu elmanın çizgisini koyduk. Yanındaki elmaya dokun.",
          ),
          hit(194, 160, "Yeni elma"),
        ],
      },
      {
        say: "İki elma, iki çizgi. Bu taneli bitkiye başak deriz. Başaklara dokun.",
        art: harvest(3),
        targets: [
          hit(140, 229, "İki başak", "", 220, 116),
          hit(
            140,
            85,
            "İki elma",
            "Bunlar elma. Taneleri olan başaklara bak.",
            220,
            116,
          ),
        ],
      },
      {
        say: "İkisinde de iki çizgi var. Elmalara dokun, resimlerini de koyalım.",
        art: harvest(4),
        targets: [
          hit(140, 85, "Elmalar", "", 220, 116),
          hit(
            140,
            229,
            "Başaklar",
            "Bunlar başak. Önce elmaları seç.",
            220,
            116,
          ),
        ],
      },
      {
        say: "Şimdi de başaklara dokun. Onların da resmi olsun.",
        art: harvest(5),
        targets: [
          hit(140, 229, "Başaklar", "", 220, 116),
          hit(
            140,
            85,
            "Elmalar",
            "Elmanın resmi var. Başaklara dokun.",
            220,
            116,
          ),
        ],
      },
      {
        say: "Elmalarla başakları kaldırdık. Hangisi elmaları anlatıyor?",
        art: record(150, 160, 2, apple) + record(450, 160, 2, grain),
        targets: [appleNote, grainNote],
        solo: true,
      },
      {
        say: "Şimdi üç elma var. Hangi resmin yanında üç çizgi var?",
        art:
          produce(300, 79, 3, apple) +
          record(150, 222, 2, apple) +
          record(450, 222, 3, apple),
        targets: [
          hit(
            150,
            222,
            "Elma ve iki çizgi",
            "İki çizgi var. Bir elmanın çizgisi eksik.",
            244,
            122,
          ),
          hit(450, 222, "Elma ve üç çizgi", "", 244, 122),
        ],
        solo: true,
      },
      {
        say: "Resim bize neyi saydığımızı söylüyor. Çizgiler de kaç tane olduğunu.",
        art: produce(300, 79, 3, apple) + record(300, 222, 3, apple),
        targets: [],
      },
    ],
  },
  399: {
    title: "Aynı torba",
    steps: [
      {
        say: "Bu torbanın üstünde güneş resmi var. Torbayı aç.",
        art: bagScene(1),
        targets: [touchSun],
      },
      {
        say: "Bir taş çıktı. Taşa dokun, kâseye düşsün.",
        art: bagScene(2),
        targets: [touchStone],
      },
      {
        say: "Taşı kâseye koyduk. Aynı torbaya bir daha bakalım.",
        art: bagScene(3),
        targets: [touchSun],
      },
      {
        say: "Güneşli torba boş. Şimdi de yaprak resmi olan torbayı aç.",
        art: bagScene(4),
        targets: [emptyBag, touchLeaf],
      },
      {
        say: "Yeni torbadan da bir taş çıktı. Kâseye koymak için taşa dokun.",
        art: bagScene(5),
        targets: [touchStone],
      },
      {
        say: "Kâsemizde iki taş var. Güneşli torbaya tekrar bak.",
        art: bagScene(6),
        targets: [
          touchSun,
          hit(
            483,
            92,
            "Yapraklı torba",
            "Üstünde yaprak var. Güneşli torbayı bul.",
            157,
            159,
          ),
        ],
      },
      {
        say: "Torba hâlâ boş. Kâsemizde şimdi kaç taş var?",
        art: sack(300, false, true) + dish(150, 256, 2) + dish(450, 256, 3),
        targets: [
          hit(150, 250, "İki taş", "", 237, 126),
          hit(
            450,
            250,
            "Üç taş",
            "Boş torbadan yeni taş çıkmadı. İki taşlı kâseyi bul.",
            237,
            126,
          ),
        ],
        solo: true,
      },
      {
        say: "Aynı torbayı yine gördük. İçinden çıkan taşı bir kez saydık.",
        art: bagScene(6),
        targets: [],
      },
    ],
  },
  400: {
    title: "Kilde kalan iz",
    steps: [
      {
        say: "Bu yumuşak toprağa kil denir. Parmağını kile bastır.",
        art: slab(300, 156, 336, 198),
        targets: [hit(300, 156, "Yumuşak kil", "", 336, 198)],
      },
      {
        say: "Parmağın kalktı, izi kaldı. Şimdi çubuğu bastır.",
        art: clay(true, false) + stick(489, 155, 1.52),
        targets: [hit(489, 155, "Çubuk", "", 116, 168)],
      },
      {
        say: "Çubuk ince bir çizgi yaptı. Parmağının izi hangisi?",
        art: clay(true, true),
        targets: [
          hit(172, 155, "Parmak izi", "", 124, 140),
          hit(
            313,
            155,
            "Çubuk izi",
            "Bu çizgiyi çubuk yaptı. Parmağının izi daha geniş.",
            124,
            140,
          ),
        ],
        solo: true,
      },
      {
        say: "Eskiden insanlar kile iz bırakırdı. Sen de başağın resmini bas.",
        art: slab(180, 155, 286, 158) + grain(462, 155, 1.58),
        targets: [hit(462, 155, "Başak", "", 142, 156)],
      },
      {
        say: "Bir başak var. Çubuğa dokun, kile bir çizgi koy.",
        art: feeds(1),
        targets: [touchStylus],
      },
      {
        say: "Bir başak daha geldi. Çubukla bir çizgi daha yap.",
        art: feeds(2),
        targets: [touchStylus],
      },
      {
        say: "İki çizgi yaptın. Güneşe dokun, kil kurusun.",
        art: tablet(2) + produce(463, 207, 2, grain) + at(463, 76, sun, 1.45),
        targets: [hit(463, 76, "Güneş", "", 124, 124)],
      },
      {
        say: "Başaklar gitti. Kuru kildeki izlere bak. Kaç başak vardı?",
        art:
          record(300, 76, 2, grain, true) +
          grainChoice(165, 1) +
          grainChoice(438, 2),
        targets: [
          hit(
            165,
            222,
            "Bir başak",
            "Bir çizgi daha var. Her çizgi için bir başak gerek.",
            234,
            130,
          ),
          hit(438, 222, "İki başak", "", 234, 130),
        ],
        solo: true,
      },
      {
        say: "Kil kuruyunca da çizgiler kaldı. İki çizgi, iki başak.",
        art: record(300, 76, 2, grain, true) + produce(300, 222, 2, grain),
        targets: [],
      },
    ],
  },
  401: {
    title: "Çubukları sayalım",
    steps: [
      {
        say: "İki çubuk yan yana. Tek duran çubuğu da yanlarına koy.",
        art: sticks(214, 155, 2, 42) + stick(439, 155),
        targets: [hit(439, 155, "Tek duran çubuk", "", 120, 146)],
      },
      {
        say: "Bir, iki, üç. Üç çubuğu bir arada tutmak için ipe dokun.",
        art: sticks(300, 95, 3, 48) + at(300, 232, band, 1.42),
        targets: [hit(300, 232, "İp", "", 153, 114)],
      },
      {
        say: "Bir demet yaptık. İçinde kaç çubuk var?",
        art:
          bundle(300, 77, 1.19) + measureChoice(155, 2) + measureChoice(445, 3),
        targets: [
          hit(
            155,
            222,
            "İki çubuk",
            "İki çubuğu eşledik. Demette bir çubuk daha kaldı.",
            234,
            150,
          ),
          hit(445, 222, "Üç çubuk", "", 234, 150),
        ],
        solo: true,
      },
      {
        say: "Bu kez bir çubuk daha geldi. Demete dokun, ayrı ayrı kutulara koyalım.",
        art: tray(false),
        targets: [
          hit(175, 157, "Demet", "", 171, 175),
          hit(
            426,
            157,
            "Tek çubuk",
            "Bu tek bir çubuk. İple bağlı olanları bul.",
            122,
            172,
          ),
        ],
      },
      {
        say: "Demetler ayrı, tekler ayrı. Tek çubuğa dokun, yolun boyunu ölçelim.",
        art: tray(true),
        targets: [
          hit(
            175,
            157,
            "Demet",
            "İçinde üç çubuk var. Tek olanı bul.",
            171,
            175,
          ),
          hit(426, 157, "Tek çubuk", "", 122, 172),
        ],
        solo: true,
      },
      {
        say: "İki direk arasındaki yola bak. Çubuğa dokun, yolun başına koyalım.",
        art: measured(0) + laid(300, 221, 2),
        targets: [hit(300, 221, "Ölçü çubuğu", "", 211, 119)],
      },
      {
        say: "Yol bitmedi. Aynı boyda bir çubuk daha var. Boşluğa dokun.",
        art: measured(1) + laid(300, 221, 2),
        targets: [
          hit(394, 72, "Boş yer", "", 188, 106),
          hit(
            206,
            72,
            "Çubuk",
            "Burada zaten bir çubuk var. Yanındaki boşluğu bul.",
            188,
            106,
          ),
        ],
      },
      {
        say: "Çubuklar uç uca geldi. Yol kaç çubuk boyunda?",
        art: measured(2) + measureChoice(155, 2) + measureChoice(445, 3),
        targets: [
          hit(155, 222, "İki çubuk", "", 234, 150),
          hit(
            445,
            222,
            "Üç çubuk",
            "Üçüncü çubuk direği geçerdi. Yoldakileri say.",
            234,
            150,
          ),
        ],
        solo: true,
      },
      {
        say: "Yol iki çubuk boyunda. İki çubuğun arasında boşluk bırakmadık.",
        art: measured(2) + measureChoice(300, 2),
        targets: [],
      },
    ],
  },
  402: {
    title: "Paylaşalım",
    steps: [
      {
        say: "İki oyuncak kuş, bir ekmek. Ekmeğe dokun, ortadan ayıralım.",
        art: friends(2, 0, false),
        targets: [touchBread],
      },
      {
        say: "Parçalar aynı boyda. Birine dokun, kuşlara birer parça verelim.",
        art: friends(2, 0),
        targets: [
          hit(204, 254, "İlk yarım", "", 161, 114),
          hit(396, 254, "Öteki yarım", "", 161, 114),
        ],
      },
      {
        say: "Her kuş yarım ekmek aldı. Parçaları yeniden birleştir.",
        art: friends(2, 2),
        targets: [
          hit(204, 159, "İlk yarım", "", 161, 108),
          hit(396, 159, "Öteki yarım", "", 161, 108),
        ],
      },
      {
        say: "İki yarım bir bütün etti. Ekmeğe dokun, başka türlü bölelim.",
        art: friends(2, 0, false),
        targets: [touchBread],
      },
      {
        say: "Birinde parçalar aynı boyda. Hangisinde ekmeği eşit paylaştık?",
        art: pairs(155, 100) + pairs(445, 150),
        targets: [
          hit(
            155,
            159,
            "Küçük parça ve büyük parça",
            "Bu kutuda bir parça daha büyük. Aynı boyda olanları bul.",
            264,
            186,
          ),
          hit(445, 159, "Aynı boyda iki parça", "", 264, 186),
        ],
        solo: true,
      },
      {
        say: "Yeni bir ekmek ve üç kuş var. Ekmeğe dokun, üç eş parça yapalım.",
        art: friends(3, 0, false),
        targets: [touchBread],
      },
      {
        say: "Çemberin içindeki kuşa dokun. İlk parçayı ona verelim.",
        art: friends(3, 0),
        targets: [birdChoice(108, "İlk kuş")],
      },
      {
        say: "İlk kuş payını aldı. Şimdi yanında duran kuşa bir parça ver.",
        art: friends(3, 1),
        targets: [hasBread(108, "İlk kuş"), birdChoice(300, "Yanındaki kuş")],
      },
      {
        say: "Bir parça kaldı. Henüz ekmeğini almayan kuşu bul.",
        art: friends(3, 2),
        targets: [
          hasBread(108, "İlk kuş"),
          hasBread(300, "Ortadaki kuş"),
          birdChoice(492, "Son kuş"),
        ],
        solo: true,
      },
      {
        say: "Üç kuş da aynı boyda birer parça aldı. Her birine ekmeğin üçte biri düştü.",
        art: friends(3, 3),
        targets: [],
      },
    ],
  },
};
