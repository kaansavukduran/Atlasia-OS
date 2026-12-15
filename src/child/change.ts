import {
  type Stories,
  hit,
  at,
  disk,
  box,
  line,
  dots,
  apple,
  bird,
  leaf,
  cream,
  gold,
  red,
  teal,
  ink,
} from "./kit";

const sun = (x: number, y: number, scale = 1) =>
  at(
    x,
    y,
    dots(
      8,
      (i) =>
        `<g transform="rotate(${45 * i})">${line("M0 -30v-8", "#be671e", 5)}</g>`,
    ) +
      disk(0, 0, 23, gold, "#93421f") +
      disk(-7, -7, 6, "#fff0a8"),
    scale,
  );
const plate = (x: number, y: number, r: number) =>
  disk(x, y + 4, r, "#c6a175") +
  disk(x, y, r, "#fffef5", "#98633c") +
  disk(x, y, r - 8, cream, "#ecbe7e", 2);

function dial(step: number) {
  const compass =
    disk(300, 160, 99, "#ecc07e", "#996335") +
    disk(300, 160, 90, "#fffbee") +
    dots(
      4,
      (i) =>
        `<g transform="rotate(${90 * i} 300 160)">${disk(396, 160, 5, ink)}</g>`,
    );
  const needle = `<g transform="rotate(${-90 * step} 300 160)"><path d="M300 148H360V126L398 160L360 194V172H300Z" stroke-linejoin="round" stroke="${ink}" stroke-width="4" fill="${red}"/></g>`;
  return (
    compass +
    dots(
      step,
      (i) =>
        `<g transform="rotate(${-90 * i} 300 160)">${line("M408 138Q391 70 322 52", teal, 5)}${line("M334 43L322 52L331 63", teal, 4)}</g>`,
    ) +
    needle +
    disk(300, 160, 38, "#174d41", ink) +
    disk(300, 155, 35, teal, ink) +
    disk(288, 141, 8, "#8bcfb3") +
    apple(466, 160, 1.24) +
    sun(300, 34, 0.77) +
    bird(130, 160, 1.29) +
    leaf(300, 285, 0.85)
  );
}
const spin = hit(300, 160, "Düğme");

const half = (x: number, y: number, side: 1 | -1, scale = 1) =>
  at(
    x,
    y,
    `<g transform="scale(${side} 1)">
  <path d="M0-55A55 55 0 0 1 0 55Z" fill="#f4b75b" stroke="#7c4024" stroke-width="4"/>
  ${line("M18 -40Q36 -33 42 -16", "#ffdf99", 6)}
  ${disk(15, -16, 7, "#8a4728") + disk(31, 6, 8, "#8a4728") + disk(13, 31, 5, "#8a4728")}</g>`,
    scale,
  );
const whole = (x: number, y: number, scale = 1) =>
  half(x, y, -1, scale) +
  half(x, y, 1, scale) +
  line(`M${x} ${y - scale * 52}v${scale * 104}`, "#f4b75b", 5 * scale);
const strokes = (x: number, y: number, n: number) =>
  dots(n, (i) =>
    line(`M${x + 30 * (i - (n - 1) / 2) + 6} ${y - 19}l-12 38`, "#713c28", 10),
  );
const card = (x: number, y: number, w = 170, h = 104) =>
  box(x - w / 2, y - h / 2, w, h, "#fffdf3", 20, "#a67442");
const countCards = (y: number) =>
  card(188, y) + strokes(188, y, 2) + card(412, y) + strokes(412, y, 1);

function cookies(joined: boolean, marked: boolean, first = true) {
  return (
    plate(164, 106, 86) +
    whole(164, 106) +
    plate(436, 106, 86) +
    (joined ? whole(436, 106) : half(421, 106, -1) + half(451, 106, 1)) +
    card(164, 250, 162, 100) +
    (first ? strokes(164, 250, 1) : "") +
    card(436, 250, 162, 100) +
    (marked ? strokes(436, 250, 1) : "")
  );
}

function tree(grown: number) {
  const branch = (x: number, y: number, gap: number) =>
    line(`M${x} ${y}l${-gap} 100m${gap} -100l${gap} 100`, "#8a5527", 7);
  return (
    (grown ? branch(300, 56, 126) : "") +
    (grown >= 2 ? branch(174, 156, 61) : "") +
    (grown >= 3 ? branch(426, 156, 61) : "") +
    apple(300, 56, 1.03) +
    (grown ? apple(174, 156) + apple(426, 156) : "") +
    (grown >= 2 ? apple(113, 256) + apple(235, 256) : "") +
    (grown >= 3 ? apple(365, 256) + apple(487, 256) : "") +
    (grown ? strokes(61, 111, 1) : "") +
    (grown >= 3 ? strokes(61, 210, 1) : "")
  );
}

const stalkX = (n: number) => 120 + 180 * (n - 1);
const stalkY = (n: number) => 226 - 55 * n;
function garden(n: number, marked = 0) {
  return dots(n, (i) => {
    const x = stalkX(i + 1),
      tip = stalkY(i + 1);
    return (
      card(x, 265, 154, 82) +
      dots(i + 1, (j) => sun(x + (j - i / 2) * 47, 265, 0.54)) +
      line(`M${x} 225V${tip}`, "#436140", 8) +
      dots(
        i + 1,
        (j) =>
          `<g transform="translate(${x} ${206 - 55 * j}) scale(${j % 2 === 0 ? 1 : -1} 1)">${leaf(27, -21, 0.65)}</g>`,
      ) +
      disk(x, tip, i < marked ? 17 : 10, i < marked ? red : gold, ink)
    );
  });
}
const tipHit = (n: number) => hit(stalkX(n), stalkY(n), "Dalın ucu");
const leafCard = (x: number, n: number) =>
  card(x, 230, 220, 129) +
  dots(n, (i) => leaf(x + 64 * (i - (n - 1) / 2), 230, 0.75));

export const change: Stories = {
  412: {
    title: "Dönen ok",
    steps: [
      {
        say: "Bu bir ok. Sivri ucu elmayı gösteriyor. Elmaya dokun.",
        art: dial(0),
        targets: [hit(466, 160, "Elma", "", 126, 126)],
      },
      {
        say: "Ortadaki yuvarlak bir düğme. Basınca ok dönüyor. Dene.",
        art: dial(0),
        targets: [spin],
      },
      {
        say: "Şimdi güneşi gösteriyor. Düğmeye bir kez daha bas.",
        art: dial(1),
        targets: [spin],
      },
      {
        say: "Ok şimdi neyi gösteriyor? Dokun, göster.",
        art: dial(2),
        targets: [
          hit(130, 160, "Kuş", "", 130, 130),
          hit(
            466,
            160,
            "Elma",
            "Elma okun arkasında. Sivri ucu takip et.",
            126,
            126,
          ),
          hit(300, 53, "Güneş", "Güneşi geçti. Sivri ucuna bak."),
          hit(300, 267, "Yaprak", "Henüz yaprağa gelmedi. Sivri ucuna bak."),
        ],
        solo: true,
      },
      {
        say: "Elma, güneş, kuş. Aynı kadar daha dönse sıra neye gelir?",
        art: dial(2),
        targets: [
          hit(
            130,
            160,
            "Kuş",
            "Kuşta duruyor. Kuştan sonra ne gelir?",
            130,
            130,
          ),
          hit(
            466,
            160,
            "Elma",
            "Arada bir resim daha var. Kuşa yakın olana bak.",
            126,
            126,
          ),
          hit(300, 53, "Güneş", "Güneşi geçti. Henüz uğramadığı resmi bul."),
          hit(300, 267, "Yaprak"),
        ],
        solo: true,
      },
      {
        say: "Yaprağa geldi. Bir kez daha döndür.",
        art: dial(3),
        targets: [spin],
      },
      {
        say: "Yine elmayı gösteriyor! Okun boyu aynı kaldı. Sadece yönü değişti.",
        art: dial(4),
        targets: [],
      },
    ],
  },
  413: {
    title: "Yarım nereye gitti?",
    steps: [
      {
        say: "Bu bütün bir kurabiye. Dokun, tam ortadan bölelim.",
        art: plate(300, 155, 134) + whole(300, 155, 1.8),
        targets: [hit(300, 155, "Bütün kurabiye", "", 226, 226)],
      },
      {
        say: "İki eş parça oldu. Her birine yarım diyoruz. Bir yarıma dokun.",
        art:
          plate(300, 155, 134) +
          half(273, 155, -1, 1.65) +
          half(327, 155, 1, 1.65),
        targets: [
          hit(223, 155, "Bir yarım", "", 128, 204),
          hit(377, 155, "Öteki yarım", "", 128, 204),
        ],
      },
      {
        say: "Yanına bir bütün koyduk. Sadece bütüne çizgi koyalım. Bütüne dokun.",
        art: cookies(false, false, false),
        targets: [
          hit(164, 106, "Bütün", "", 170, 170),
          hit(
            436,
            106,
            "İki yarım",
            "Bunlar ayrı iki parça. Tek parça olanı bul.",
            170,
            170,
          ),
        ],
        solo: true,
      },
      {
        say: "Yalnız bir çizgi oldu. Yarımları saymadık. Onlara dokun, birleşsinler.",
        art: cookies(false, false),
        targets: [hit(436, 106, "İki yarım", "", 170, 170)],
      },
      {
        say: "İki yarım bir bütün etti. Yeni bütünün altına da çizgi koy.",
        art: cookies(true, false),
        targets: [hit(436, 250, "Boş yer", "", 162, 100)],
      },
      {
        say: "Şimdi kaç bütün kurabiyemiz var? Çizgilerle göster.",
        art:
          plate(164, 81, 68) +
          whole(164, 81, 0.84) +
          plate(436, 81, 68) +
          whole(436, 81, 0.84) +
          countCards(239),
        targets: [
          hit(188, 239, "İki çizgi", "", 170, 104),
          hit(
            412,
            239,
            "Bir çizgi",
            "Bu tek çizgi. Birleşen yarımları da say.",
            170,
            104,
          ),
        ],
        solo: true,
      },
      {
        say: "İki bütün! Yarımları saymayınca bir kurabiye eksik saymıştık.",
        art: cookies(true, true),
        targets: [],
      },
    ],
  },
  414: {
    title: "Elmalar çoğalıyor",
    steps: [
      {
        say: "Oyunumuzda her elma iki yeni elma veriyor. Elmaya dokun.",
        art: tree(0),
        targets: [hit(300, 56, "Elma", "", 120, 108)],
      },
      {
        say: "Bir elma iki elma verdi. Bir çizgi koyduk. Şimdi bu elmaya dokun.",
        art: tree(1),
        targets: [hit(174, 156, "İlk yeni elma", "", 125, 108)],
      },
      {
        say: "İki yeni elma çıktı. Ortadaki sırada dal vermeyen elmaya dokun.",
        art: box(107, 106, 386, 100, "#ffe2a2", 42) + tree(2),
        targets: [
          hit(426, 156, "Öteki elma", "", 125, 108),
          hit(
            174,
            156,
            "İlk yeni elma",
            "Bundan iki dal çıktı. Öteki elmaya bak.",
            125,
            108,
          ),
        ],
        solo: true,
      },
      {
        say: "Yeni elmaları sayalım. Bir, iki, üç. Bir tane daha var. Ona dokun.",
        art: tree(3) + dots(3, (i) => disk([113, 235, 365][i], 305, 7, teal)),
        targets: [hit(487, 256, "Son elma", "", 105, 106)],
      },
      {
        say: "Üçten sonra dört gelir. Dört elma için kaç kez çoğaldık? Çizgilere bak.",
        art: at(145, 0, tree(3), 0.65) + countCards(253),
        targets: [
          hit(188, 253, "İki kez", "", 170, 104),
          hit(
            412,
            253,
            "Bir kez",
            "İlkinde iki elma geldi. Sonra bir kez daha çoğaldılar.",
            170,
            104,
          ),
        ],
        solo: true,
      },
      {
        say: "Önce birden ikiye, sonra ikiden dörde. Her seferinde iki katı oldu.",
        art: tree(3),
        targets: [],
      },
    ],
  },
  415: {
    title: "Büyümenin resmi",
    steps: [
      {
        say: "Bu oyunda her güneş bir yaprak açtırır. Güneşe dokun.",
        art: card(300, 160, 234, 217) + sun(300, 160, 2),
        targets: [hit(300, 160, "Güneş", "", 234, 217)],
      },
      {
        say: "Bir güneş, bir yaprak. Şimdi iki güneşe dokun.",
        art:
          garden(1) +
          card(300, 265, 154, 82) +
          sun(276.5, 265, 0.54) +
          sun(323.5, 265, 0.54),
        targets: [hit(300, 262, "İki güneş", "", 154, 110)],
      },
      {
        say: "İki güneşle iki yaprak açtı. Sıra üç güneşte. Onlara dokun.",
        art:
          garden(2) +
          card(480, 265, 154, 82) +
          dots(3, (i) => sun(433 + i * 47, 265, 0.54)),
        targets: [hit(480, 262, "Üç güneş", "", 154, 110)],
      },
      {
        say: "Şimdi üç güneş için yaprakları seç.",
        art:
          card(300, 70, 308, 112) +
          dots(3, (i) => sun(215 + 85 * i, 70, 0.88)) +
          leafCard(168, 2) +
          leafCard(432, 3),
        targets: [
          hit(432, 230, "Üç yaprak", "", 220, 129),
          hit(
            168,
            230,
            "İki yaprak",
            "Bir güneş açıkta kalıyor. Her güneş için bir yaprak bul.",
            220,
            129,
          ),
        ],
        solo: true,
      },
      {
        say: "Bir, iki, üç yaprak. Dalların ucunda sarı toplar var. İlkine dokun.",
        art: garden(3),
        targets: [tipHit(1)],
      },
      {
        say: "Topu boyadık. İki yapraklı dalın ucunu da boya.",
        art: garden(3, 1),
        targets: [
          tipHit(2),
          hit(
            480,
            61,
            "Üç yapraklı dal",
            "Bu dalda üç yaprak var. İki yapraklı olanı bul.",
          ),
          hit(
            120,
            171,
            "Tek yapraklı dal",
            "Bu dal boyandı. İki yapraklı olanı bul.",
          ),
        ],
        solo: true,
      },
      {
        say: "Son topu da boya. Sonra hepsini bir çizgiyle birleştirelim.",
        art: garden(3, 2),
        targets: [tipHit(3)],
      },
      {
        say: "İşte büyümenin resmi! Her yeni güneşle dal bir yaprak daha uzadı.",
        art: line("M120 171L480 61", red, 7) + garden(3, 3),
        targets: [],
      },
    ],
  },
};
