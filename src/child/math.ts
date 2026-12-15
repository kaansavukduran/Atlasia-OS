import { type Stories, hit, at, disk, box, line, apple, dots } from "./kit";
import { bundle, stick } from "./memory";

const star = `<path d="M0-37 10-12 37-10 16 8 22 35 0 21-22 35-16 8-37-10-10-12Z" stroke-linejoin="round" stroke="#553d24" stroke-width="4" fill="#ffdf6f"/><path d="M0-29 6-7 26-7 2 3-20 20-12 5-25-7-6-8Z" fill="#fff6b5"/>`;

function tile(
  x: number,
  round: boolean,
  stamp = "",
  scale = 1,
  color = "#3487a7",
) {
  const edge = round ? 68 : 9;
  return at(
    x,
    157,
    `<ellipse cy="72" rx="68" ry="10" fill="#714121" opacity=".16"/>
    <rect x="-68" y="-60" width="136" height="136" rx="${edge}" fill="#834c35" stroke="#482d21" stroke-width="4"/>
    <rect x="-68" y="-68" width="136" height="136" rx="${edge}" fill="${color}" stroke="#482d21" stroke-width="4"/>
    <rect x="-56" y="-56" width="112" height="112" rx="${edge}" fill="none" stroke="#fff1be" stroke-width="3" stroke-dasharray="4 7" stroke-linecap="round"/>${stamp}`,
    scale,
  );
}

// A pair of recessed channels, measured with exactly the same plank.
// The gaps are visible even to someone who cannot count yet.
function plank(x: number, y: number, w: number) {
  return at(
    x,
    y,
    box(-w / 2, -25, w, 56, "#a76134", 8, "#613923") +
      box(-w / 2, -28, w, 49, "#edac57", 8, "#613923") +
      line(`M${-w / 2 + 10}-17 h${w - 20}`, "#ffd289", 6) +
      `<path d="M${-w / 2 + 11} 4q${w * 0.2} -7 ${w * 0.4} 0t${w * 0.4} 0" stroke="#b77539" stroke-width="3" stroke-linecap="round" fill="none"/>` +
      disk(0, 0, 6, "#734026") +
      disk(-1, -1, 2, "#ffe19a"),
  );
}

function track(y: number, length: number, size = 0, filled = 0) {
  const w = length * 100;
  return (
    box(90, y - 44, w + 20, 88, "#d7bd88", 16, "#795238") +
    box(99, y - 34, w + 2, 68, "#704a34", 9, "#4c2e22") +
    dots(length - 1, (i) =>
      line(`M${200 + i * 100} ${y - 24}v48`, "#b08a5a", 3),
    ) +
    dots(filled, (i) => plank(100 + size * 100 * (i + 0.5), y, size * 100 - 4))
  );
}
const paths = (n: number, m: number, size: number, a: number, b: number) =>
  track(63, n, size, a) + track(166, m, size, b);

// Inscribed rails meet the shore at the corners. The outer fence meets
// it at the middle of each rail. The shore has the same radius throughout.
function pond(x: number, y: number, r: number, n = 0, outside = false) {
  const reeds = `<path d="M-27-17q8-16 27-3m4 0q20 10 32-2M-38 34q14-13 30-3m4 1q20 8 31-3" stroke="#a4e3d7" stroke-width="5" fill="none" stroke-linecap="round"/>
   <path d="M-14 7a17 17 0 1 0 7-13L0 7Z" fill="#87b652" stroke="#275c4b" stroke-width="3"/>`;
  const radius = outside ? 100 / Math.cos(Math.PI / n) : 100;
  const points = Array.from({ length: n }, (_, i) => {
    const t = ((2 * i + 1) * Math.PI) / n;
    return [
      +(radius * Math.cos(t)).toFixed(2),
      +(radius * Math.sin(t)).toFixed(2),
    ];
  });
  return at(
    x,
    y,
    disk(0, 0, 108, "#b9cf81") +
      disk(0, 0, 100, "#46aaae", "#195763", 5) +
      reeds +
      (n
        ? `<polygon points="${points.map((p) => p.join(",")).join(" ")}" fill="none" stroke="#623921" stroke-width="12" stroke-linejoin="round"/>
    <polygon points="${points.map((p) => p.join(",")).join(" ")}" fill="none" stroke="#ffce75" stroke-width="6" stroke-linejoin="round"/>` +
          points
            .map(([a, b]) => disk(a, b, 6, "#f4974a", "#6a361b", 3))
            .join("")
        : ""),
    r / 100,
  );
}

function pear(x: number, y: number, scale = 1) {
  return at(
    x,
    y,
    `<path d="M0-21Q-7-38 6-44" stroke="#6b3924" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="M-2-32Q-8-48-30-42Q-23-24-2-32" fill="#4c8b42" stroke="#3b5a2e" stroke-width="3"/>
  <path d="M-13-19Q-11-29 0-29T14-18C15-6 32-4 32 15Q31 37 0 37Q-34 36-32 12C-30-5-15-4-13-19" fill="#a7bc45" stroke="#47552a" stroke-width="4"/>
  <path d="M-19 8q-5 6-3 11" fill="none" stroke="#f0eca1" stroke-width="7" stroke-linecap="round"/>
  <path d="M5 30Q29 28 24 7Q21 23 5 30" fill="#708f3b"/>`,
    scale,
  );
}
function token(x: number, y: number, s = 1) {
  return at(
    x,
    y,
    disk(0, 3, 25, "#ad6928", "#71401c") +
      disk(0, 0, 25, "#ffd264", "#71401c") +
      disk(0, 0, 17, "none", "#c58031", 3) +
      disk(0, 0, 6, "#c58031") +
      line("M-17-6Q-13-16-5-17", "#fff1b8", 4),
    s,
  );
}
// One apple and one pear trade for three tokens. The second tray
// differs only by one apple and the corresponding extra token.
function market(extra: boolean, shade = false, takeApple = false) {
  function row(y: number, more: boolean) {
    return (
      box(16, y - 57, 568, 114, "#fffaed", 25, "#a57848") +
      line(`M285 ${y - 42}v84`, "#ad8758", 4) +
      pear(73, y, 0.95) +
      (takeApple ? "" : apple(151, y, 0.92)) +
      dots(takeApple ? 2 : 3, (i) => token(343 + i * 64, y)) +
      (shade
        ? box(24, y - 50, 174, 100, "#fff2d7cc", 12) +
          box(302, y - 50, 202, 100, "#fff2d7cc", 12)
        : "") +
      (more ? apple(229, y, 0.92) + token(535, y) : "")
    );
  }
  return row(82, false) + (extra ? row(236, true) : "");
}
const tokens = (x: number, y: number, n: number) =>
  dots(n, (i) => token(x + 64 * (i - (n - 1) / 2), y));

// Three sticks tied together count as one bundle. A hollow mark
// keeps the empty position visible when the other mark is moved.
function record(
  bundleCount: 0 | 1,
  stickCount: 0 | 1,
  left: string,
  right: string,
) {
  return (
    box(61, 14, 478, 292, "#fffbeb", 25, "#966a42") +
    line("M300 15V305 M62 172H538", "#966a42", 4) +
    (bundleCount ? bundle(180, 93, 1.26) : "") +
    (stickCount ? stick(420, 93, 1.26) : "") +
    at(180, 238, left) +
    at(420, 238, right)
  );
}
const dot = disk(0, 0, 25, "#236f67", "#17463f", 4);
const empty = disk(0, 0, 25, "none", "#175f57", 8);

const rust = "#c85d3d";
const square = "Bu taşın köşeleri var. Parmağını kenarında gezdir.";
const stamped = "Bu taşta yıldız var. Üstü boş olanı ara.";
const twoPaths = paths(4, 2, 2, 2, 1);
const shortRow = (x: number, y: number) =>
  box(x - 130, y - 46, 260, 92, "#fffaed", 18, "#a57848") +
  line(`M${x - 27} ${y - 34}v68`, "#ad8758", 4);
const appleTrade = shortRow(300, 82) + apple(219, 82, 0.95) + token(351, 82);
const pearTrade =
  shortRow(300, 236) + pear(219, 236, 0.95) + tokens(351, 236, 2);

export const math: Stories = {
  403: {
    title: "Yıldızlı taşlar",
    steps: [
      {
        say: "Bu bir yıldız. Yıldıza dokun.",
        art: at(300, 160, star, 2.7),
        targets: [hit(300, 160, "Yıldız", "", 210, 210)],
      },
      {
        say: "Yıldızı bir taşa koyduk. Yıldızlı taşı bul.",
        art: tile(170, false) + tile(430, true, star),
        targets: [
          hit(
            170,
            160,
            "Boş taş",
            "Bu taş boş. Yıldızı öteki taşta ara.",
            160,
            160,
          ),
          hit(430, 160, "Yıldızlı taş", "", 160, 160),
        ],
      },
      {
        say: "Yıldızın altındaki taş yuvarlak. Bir yıldızlı taş daha bul.",
        art: tile(170, true, star, 1, rust) + tile(430, false, "", 1, rust),
        targets: [
          hit(170, 160, "Yıldızlı taş", "", 160, 160),
          hit(
            430,
            160,
            "Boş taş",
            "Bu taş boş. Yıldızı öteki taşta ara.",
            160,
            160,
          ),
        ],
        solo: true,
      },
      {
        say: "İki yıldız da yuvarlak bir taşta. Yıldızlardan birine dokun.",
        art: tile(170, true, star, 1, rust) + tile(430, true, star),
        targets: [
          hit(170, 160, "Soldaki yıldız", "", 160, 160),
          hit(430, 160, "Sağdaki yıldız", "", 160, 160),
        ],
      },
      {
        say: "Bir taş daha geldi. Yıldızı olmayan taşı bul.",
        art:
          tile(105, true, star, 1, rust) +
          tile(300, true) +
          tile(495, true, star),
        targets: [
          hit(105, 160, "Soldaki yıldız", stamped, 160, 160),
          hit(300, 160, "Yıldızsız taş", "", 160, 160),
          hit(495, 160, "Sağdaki yıldız", stamped, 160, 160),
        ],
        solo: true,
      },
      {
        say: "O da yuvarlak! Şimdi hem yuvarlak hem yıldızsız olanı bul.",
        art:
          tile(105, false, "", 1, rust) +
          tile(300, true, star) +
          tile(495, true, "", 1, rust),
        targets: [
          hit(105, 160, "Köşeli taş", square, 160, 160),
          hit(300, 160, "Yıldızlı taş", stamped, 160, 160),
          hit(495, 160, "Yıldızsız yuvarlak", "", 160, 160),
        ],
        solo: true,
      },
      {
        say: "Burada yıldızlı taşlar yuvarlak. Ama yıldızsız bir yuvarlak da var.",
        art:
          tile(105, true, star) +
          tile(300, true, star, 1, rust) +
          tile(495, true, "", 1, rust),
        targets: [],
      },
    ],
  },
  404: {
    title: "Tahta yolu doldur",
    steps: [
      {
        say: "Bu bir tahta. Dokun, onu boş yere koyalım.",
        art: track(85, 4) + plank(200, 230, 196),
        targets: [hit(200, 230, "Tahta", "", 210, 120)],
      },
      {
        say: "Biraz yer kaldı. Kalan yere bir tahta daha koy.",
        art: track(85, 4, 2, 1) + plank(400, 230, 196),
        targets: [
          hit(400, 230, "Tahta", "", 210, 120),
          hit(400, 85, "Boş yer", "", 204, 104),
        ],
      },
      {
        say: "Yol doldu. Aynı boyda bir tahta daha var. Kısa yola da koyalım.",
        art: paths(4, 2, 2, 2, 0) + plank(200, 267, 196),
        targets: [
          hit(200, 267, "Tahta", "", 210, 100),
          hit(200, 166, "Kısa yol", "", 204, 100),
        ],
      },
      {
        say: "İki yol da doldu. Daha uzun bir tahta deneyelim. Ona dokun.",
        art: twoPaths + plank(300, 267, 396),
        targets: [hit(300, 267, "Uzun tahta", "", 410, 100)],
      },
      {
        say: "Kısa yoldan taştı. Dışarıda kalan uca dokun.",
        art:
          track(75, 4, 4, 1) +
          track(222, 2) +
          plank(300, 222, 396) +
          line("M300 161v122", "#993725", 6),
        targets: [
          hit(400, 222, "Taşan uç", "", 196, 125),
          hit(
            200,
            222,
            "Yolun içinde",
            "Bu uç yolun içinde. Öteki ucuna bak.",
            196,
            125,
          ),
        ],
      },
      {
        say: "Hangi tahtayı iki yolda da kullanabiliriz?",
        art: paths(4, 2, 0, 0, 0) + plank(175, 267, 296) + plank(463, 267, 196),
        targets: [
          hit(
            175,
            267,
            "Uzun tahta",
            "Bu, kısa yoldan taşar. Biraz daha kısasını ara.",
            302,
            100,
          ),
          hit(463, 267, "Kısa tahta", "", 210, 100),
        ],
        solo: true,
      },
      {
        say: "Tam oturdu. Peki tek bir küçük tahtaya dokunursan ne olur?",
        art: twoPaths + plank(150, 267, 96),
        targets: [hit(150, 267, "Küçük tahta", "", 126, 100)],
      },
      {
        say: "Küçükler de oldu. İki yola da uyan en uzun tahtayı bul.",
        art: paths(4, 2, 1, 4, 2) + plank(176, 267, 196) + plank(425, 267, 96),
        targets: [
          hit(176, 267, "Büyük tahta", "", 212, 100),
          hit(
            425,
            267,
            "Küçük tahta",
            "Bu da sığar. Ama daha uzunu var.",
            132,
            100,
          ),
        ],
        solo: true,
      },
      {
        say: "En uzununu bulduk. Kısa yolu tek başına, uzun yolu eşiyle doldurdu.",
        art: track(88, 4, 2, 2) + track(230, 2, 2, 1),
        targets: [],
      },
    ],
  },
  405: {
    title: "Gölün kıyısında",
    steps: [
      {
        say: "Bu bir göl. Suya dokun.",
        art: pond(300, 160, 129),
        targets: [hit(300, 160, "Su", "", 259, 259)],
      },
      {
        say: "Suyun bittiği yere kıyı deriz. Kıyıdaki çubuğa dokun.",
        art:
          pond(300, 160, 122) +
          line("M214 74H386", "#623921", 14) +
          line("M214 74H386", "#ffce75", 7),
        targets: [hit(300, 74, "Çubuk", "", 192, 104)],
      },
      {
        say: "Çubuğun uçları kıyıda. Ortası suda. Bir çubuğa dokun.",
        art: pond(300, 160, 123, 4),
        targets: [
          hit(300, 260, "Alttaki çubuk", "", 240, 100),
          hit(212, 160, "Soldaki çubuk", "", 100, 100),
          hit(388, 160, "Sağdaki çubuk", "", 100, 100),
          hit(300, 60, "Üstteki çubuk", "", 240, 100),
        ],
      },
      {
        say: "Çubuklardan bir çit yaptık. Kıyıya yaklaştık. Göle dokun.",
        art: pond(300, 160, 123, 8),
        targets: [hit(300, 160, "Göl", "", 265, 265)],
      },
      {
        say: "Hangisinde çubuklarla kıyı arasında daha az su kaldı?",
        art: pond(151, 160, 108, 4) + pond(449, 160, 108, 8),
        targets: [
          hit(
            151,
            160,
            "Uzun çubuklar",
            "Çubukla kıyı arasındaki suya bak. Burada daha çok su var.",
            245,
            245,
          ),
          hit(449, 160, "Kısa çubuklar", "", 245, 245),
        ],
        solo: true,
      },
      {
        say: "Bu çit suyun dışında. Göle dokun, kısa çubuklar deneyelim.",
        art: pond(300, 160, 112, 4, true),
        targets: [hit(300, 160, "Göl", "", 255, 255)],
      },
      {
        say: "Kıyıya daha yakın duran çit hangisi?",
        art: pond(151, 160, 105, 8, true) + pond(449, 160, 105, 4, true),
        targets: [
          hit(151, 160, "Kısa çubuklar", "", 252, 252),
          hit(
            449,
            160,
            "Uzun çubuklar",
            "Köşelere bak. Suyla aralarında geniş bir boşluk kaldı.",
            252,
            252,
          ),
        ],
        solo: true,
      },
      {
        say: "Çit artık kıyıya çok yakın. Küçük boşluklar kaldı.",
        art: pond(300, 160, 122, 16, true),
        targets: [],
      },
    ],
  },
  406: {
    title: "Pazarda meyve",
    steps: [
      {
        say: "Bu bir armut. Ona dokun.",
        art: pear(300, 164, 2.5),
        targets: [hit(300, 164, "Armut", "", 200, 220)],
      },
      {
        say: "Armudun yanına bir elma geldi. Elmaya dokun.",
        art: pear(176, 162, 1.8) + apple(424, 162, 1.8),
        targets: [
          hit(176, 162, "Armut", "Bu armut. Elma öteki meyve.", 180, 180),
          hit(424, 162, "Elma", "", 180, 180),
        ],
      },
      {
        say: "Bu pazarda meyve almak için pul veriyoruz. Bir pula dokun.",
        art: tokens(300, 160, 3),
        targets: [hit(300, 160, "Pullar", "", 235, 125)],
      },
      {
        say: "Bir armutla bir elma için üç pul verdik. Meyvelere dokun.",
        art: at(0, 78, market(false)),
        targets: [hit(112, 160, "Armutla elma", "", 190, 118)],
      },
      {
        say: "Altta bir meyve daha aldık. Fazladan aldığımız meyveyi bul.",
        art: market(true),
        targets: [
          hit(
            100,
            236,
            "İki sırada da olan meyveler",
            "Bu ikisi yukarıda da var. Yanlarına ne geldi?",
            146,
            114,
          ),
          hit(229, 236, "Yeni elma", "", 105, 114),
        ],
      },
      {
        say: "Bir elma daha aldık. Onun için verdiğimiz fazla pula dokun.",
        art: market(true, true),
        targets: [
          hit(
            397,
            236,
            "Önceki üç pul",
            "O pullar ilk iki meyve için. Yeni pul hangisi?",
            174,
            114,
          ),
          hit(535, 236, "Yeni pul", "", 100, 114),
        ],
        solo: true,
      },
      {
        say: "Bir elma bir pul ediyor. İlk sıradaki elmaya dokun.",
        art: market(false) + apple(151, 236) + token(471, 236),
        targets: [
          hit(151, 82, "İlk elma", "", 107, 120),
          hit(
            151,
            236,
            "Yeni elma",
            "Bu yeni elma. Yukarıdaki elmayı bul.",
            107,
            120,
          ),
        ],
      },
      {
        say: "İlk elmayı bir pulla ayırdık. Geriye kalan pullara dokun.",
        art:
          market(false, false, true) +
          line("M151 118v71 M471 118v71", "#bc7d42", 4) +
          apple(151, 236) +
          token(471, 236),
        targets: [
          hit(375, 82, "Kalan pullar", "", 153, 116),
          hit(
            471,
            236,
            "Elmanın pulu",
            "Bu pulu ayırdık. Armut için kalanları ara.",
            122,
            116,
          ),
        ],
      },
      {
        say: "Üç puldan birini elmaya verdik. Armut için kaç pul kaldı?",
        art:
          appleTrade +
          pear(300, 179, 0.95) +
          tokens(144, 266, 1) +
          tokens(456, 266, 2),
        targets: [
          hit(
            144,
            266,
            "Bir pul",
            "Bir pul elmanın. Geriye iki pul kalıyor.",
            145,
            101,
          ),
          hit(456, 266, "İki pul", "", 167, 101),
        ],
        solo: true,
      },
      {
        say: "Bir pul elma için. İki pul armut için. Birlikte üç pul ediyor.",
        art: appleTrade + pearTrade,
        targets: [],
      },
    ],
  },
  407: {
    title: "Çubukların yeri",
    steps: [
      {
        say: "Üç çubuğu bir arada bağladık. Bu bir demet. Demete dokun.",
        art: bundle(300, 152, 2),
        targets: [hit(300, 152, "Demet", "", 210, 210)],
      },
      {
        say: "Bir de tek çubuk var. O hangisi?",
        art: record(1, 1, "", ""),
        targets: [
          hit(
            180,
            93,
            "Demet",
            "Bu bağlı bir demet. Tek başına duran çubuğu ara.",
            176,
            154,
          ),
          hit(420, 93, "Tek çubuk", "", 152, 154),
        ],
        solo: true,
      },
      {
        say: "Tek çubuk için altına bir nokta koyduk. Demetin altına da koy.",
        art: record(1, 1, "", dot),
        targets: [
          hit(180, 238, "Demetin altı", "", 206, 126),
          hit(
            420,
            238,
            "Çubuğun altı",
            "Çubuğun noktası var. Demetin altını bul.",
            206,
            126,
          ),
        ],
      },
      {
        say: "Biri demeti, biri çubuğu gösteriyor. Tek çubuğu al.",
        art: record(1, 1, dot, dot),
        targets: [
          hit(180, 93, "Demet", "Bu bir demet. Tek çubuğu al.", 176, 154),
          hit(420, 93, "Tek çubuk", "", 152, 154),
        ],
      },
      {
        say: "Tek çubuk kalmadı. Boş kalanın altına sıfır koy.",
        art: record(1, 0, dot, ""),
        targets: [
          hit(
            180,
            238,
            "Demetin altı",
            "Burada demet var. Öteki yer boş kaldı.",
            206,
            126,
          ),
          hit(420, 238, "Boş yerin altı", "", 206, 126),
        ],
        solo: true,
      },
      {
        say: "Bir demet var, tek çubuk yok. Noktanın gösterdiği demete dokun.",
        art: record(1, 0, dot, empty),
        targets: [hit(180, 93, "Demet", "", 185, 154)],
      },
      {
        say: "Bu kez tek çubuk var, demet yok. Sıfırı nereye koyalım?",
        art: record(0, 1, "", dot),
        targets: [
          hit(180, 238, "Boş yerin altı", "", 206, 126),
          hit(
            420,
            238,
            "Çubuğun altı",
            "Burada çubuk var. Demetin yeri boş.",
            206,
            126,
          ),
        ],
        solo: true,
      },
      {
        say: "Nokta şimdi tek çubuğun altında. Sıfır, demet olmadığını anlatıyor.",
        art: record(0, 1, empty, dot),
        targets: [],
      },
    ],
  },
};
