import {
  type Stories,
  hit,
  at,
  disk,
  box,
  line,
  stone,
  leaf,
  dots,
} from "./kit";
// The branch, birds and berries keep their shapes between lessons.
const put = (x: number, y: number, art: string, scale = 1, flip = false) =>
  `<g transform="translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})">${art}</g>`;

const birdColours = [
  ["#bc563c", "#883928", "#f49556"],
  ["#327a81", "#205567", "#73baa7"],
  ["#de9f36", "#9d572d", "#ffcb6c"],
];

function bird(index: number) {
  const [coat, wing, feather] = birdColours[index];
  return `<g stroke="#583b31" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-11 25v15l-7 6m7-6 7 6m12-21v15l-7 6m7-6 7 6" fill="none" stroke-width="4"/>
    <path d="M26-17l22 9-20 7" fill="#f2a442" stroke-width="3"/>
    <path d="M-29-2c4-2 6-3 9-14C-13-51 32-45 32-13Q40 36 1 36Q-25 35-36 14L-50-3q-2-6 5-5Z" fill="${coat}" stroke-width="3"/>
    <path d="M21-3q9-1 11-8C36 12 26 33 1 34q-11-1-20-7Q4 22 8 8q2-10 13-11" fill="#fff2cf" stroke="none"/>
    <path d="M-40 5Q-10-17 1 2Q11 33-28 17Z" fill="${wing}" stroke-width="2.5"/>
    <path d="M-30 5q7 5 12 2m-2 5q7 4 12-1" fill="none" stroke="${feather}" stroke-width="3"/>
    <ellipse cx="16" cy="-18" rx="7" ry="8" fill="#332b2b" stroke="none"/>
    <circle cx="18" cy="-21" r="2.4" fill="#fff" stroke="none"/>
    <ellipse cx="8" cy="-6" rx="6" ry="3" fill="${feather}" stroke="none"/>
  </g>`;
}

const berry = `<g stroke="#7d3e30" stroke-width="3" stroke-linecap="round">
  <ellipse cy="29" rx="32" ry="6" fill="#74401d" opacity=".16" stroke="none"/>
  <path d="M0-14C-32-27-40 27-5 30C37 38 34-24 0-14Z" fill="#d45743"/>
  <path d="M0-11Q0-34-6-35" fill="none"/>
  <path d="M0-20Q2-41 27-34Q22-15 0-20" fill="#5b8b4e" stroke="#325635"/>
  <path d="M-16 4q0-7 7-8" stroke="#ffbf80" fill="none" stroke-width="6"/>
</g>`;

const branch = `<g stroke-linecap="round" stroke-linejoin="round">
  <path d="M42 4Q185-5 300 1T558-1" stroke="#633b30" fill="none" stroke-width="18"/>
  <path d="M42 1Q185-8 300-2T558-4" stroke="#ac6743" fill="none" stroke-width="9"/>
  <path d="M55 12Q28 15 14-17Q46-19 55 12M551 4Q544-31 577-46Q582-19 551 4M553 1Q576-17 591 5Q569 18 553 1" fill="#679450" stroke="#405d3d" stroke-width="3"/>
</g>`;

const close = [162, 300, 438];
const far = [92, 300, 508];
const all = [0, 1, 2];
const pair = [0, 2];
const perch = (ids: number[], xs = far) =>
  at(0, 112, branch) +
  ids.map((i) => put(xs[i], 66, bird(i), 1, i === 2)).join("");

const thread = (x: number, x2: number, end = 211) =>
  line(`M${x} 120Q${x} 174 ${x2} ${end}`, "#986032", 6) +
  disk(x, 120, 6, "#f9cf77", "#744020");

function share(
  birds: number[],
  cherries: number[],
  joined: number[],
  spread = false,
) {
  const xs = spread ? far : close;
  return (
    joined.map((i) => thread(xs[i], close[i])).join("") +
    perch(birds, xs) +
    cherries.map((i) => at(close[i], 241, berry, 1.24)).join("")
  );
}

const cherryHit = (i: number, miss = "") =>
  hit(
    close[i],
    241,
    ["Soldaki kiraz", "Ortadaki kiraz", "Sağdaki kiraz"][i],
    miss,
    120,
    118,
  );
const birdHit = (i: number, miss = "") =>
  hit(far[i], 66, ["Kızıl kuş", "Mavi kuş", "Sarı kuş"][i], miss, 135, 120);
const touchBranch = () => hit(300, 114, "Dal", "", 500, 100);
const hasCherry = "Bu kuşun ipi kiraza gidiyor. İpi olmayan kuşu bul.";
const hasBird = "Bu kirazın ipi bir kuşa gidiyor. İpi olmayan kirazı bul.";
const hasStone = "Bu kuşun taşı var. Taşı olmayan kuşa dokun.";
const cover = leaf(close[2], 240, 1.32);
const missingCherry = share(all, [0, 1], [0, 1], true) + cover;

// A single stone remains when the same bird sings again.
const song = (x: number) =>
  at(x, 48, line("M-12-7l16-10M-10 3h24M-12 13l16 10", "#a04d26", 5));
const countBirds = (birds: number[], marked: number[]) =>
  marked
    .map((i) => thread(far[i], far[i], 222) + stone(far[i], 239, 1.25))
    .join("") + perch(birds);

const picture = (x: number, ids: number[]) =>
  box(x - 133, 137, 266, 149, "#fffcf2", 25, "#936648") +
  box(x - 117, 249, 234, 13, "#895131", 6) +
  ids
    .map((i, j) =>
      put(x + (j - (ids.length - 1) / 2) * 78, 214, bird(i), 0.78, i === 2),
    )
    .join("");

const chooseBirds =
  all.map((i) => stone(close[i], 64, 1.08)).join("") +
  picture(158, all) +
  picture(442, pair);

// The same plate can be picked up, emptied, and hidden under a lid.
function plate(x: number, y: number, n: number, scale = 1) {
  return at(
    x,
    y,
    `
    <ellipse cy="30" rx="108" ry="39" fill="#7b4021" opacity=".14"/>
    <path d="M-127 0Q-123 63 0 63T127 0" fill="#2d7b78" stroke="#124447" stroke-width="4"/>
    <ellipse rx="127" ry="55" stroke="#124447" stroke-width="4" fill="#96c8af"/>
    <ellipse rx="107" ry="42" stroke="#2b6660" stroke-width="3" fill="#fffbe7"/>
    ${dots(n, (i) => at((i - (n - 1) / 2) * 68, -8, berry, 1.08))}`,
    scale,
  );
}

const dishes = (n: number, m: number) =>
  plate(152, 236, n) + plate(448, 236, m);
const leftDish = (miss = "") => hit(152, 235, "Soldaki tabak", miss, 272, 150);
const rightDish = (miss = "") => hit(448, 235, "Sağdaki tabak", miss, 272, 150);
const flight = put(
  300,
  221,
  bird(1) +
    `<path d="M-6 6Q-44-8-36-57Q-6-51 3-10Q-1 7-6 6" fill="#327a81" stroke="#205567" stroke-width="3.5"/>
  <path d="M-29-38L-21-23M-27-21l8 11" stroke="#73baa7" stroke-width="4" stroke-linecap="round"/>`,
);
const sharedPlate = (n: number) =>
  plate(300, 234, n) +
  (n === 2
    ? thread(far[0], 262, 205) + thread(far[2], 330, 205)
    : n === 1
      ? thread(far[2], 296, 205)
      : "") +
  perch(pair);
const zero = (x: number, y: number) =>
  box(x - 47, y - 57, 94, 114, "#f7d290", 18, "#6e4729") +
  `<ellipse cx="${x}" cy="${y}" rx="24" ry="35" stroke="#583a26" stroke-width="11" fill="none"/>`;
const lid = (x: number, y: number) =>
  at(
    x,
    y,
    `<g stroke="#875029" stroke-width="4">
    <circle cy="-94" r="17" fill="#cc773d"/>
    <path d="M-124-1C-121-123 121-123 124-1C126 37-125 37-124-1Z" fill="#e6a356"/>
    <path d="M-120-16Q0 23 120-16M-95-61Q0-31 95-61" stroke="#ab5c30" stroke-width="7" fill="none"/>
    <path d="M-51-73Q-33-82-18-81" stroke="#ffdf96" stroke-width="7" fill="none" stroke-linecap="round"/>
  </g>`,
  );
const covered = lid(448, 235);
const noCherry = "Bu tabak boş. İçinde hiç kiraz yok.";
const oneCherry = "Bu tabakta bir kiraz var. Sıfır, hiç kiraz yok demek.";

export const counts: Stories = {
  390: {
    title: "Her kuşa bir kiraz",
    steps: [
      {
        say: "Bu kuş acıkmış. Şu kırmızı kiraza dokun.",
        art: share([1], [1], []),
        targets: [hit(300, 241, "Kiraz", "", 128, 120)],
      },
      {
        say: "İp kuşun kirazını gösteriyor. Yeni gelen kuşa da bir kiraz ayır.",
        art: share([0, 1], [0, 1], [1]),
        targets: [cherryHit(0), cherryHit(1, hasBird)],
      },
      {
        say: "Bir kuş daha geldi. İpi olmayan kiraza dokun.",
        art: share(all, all, [0, 1]),
        targets: [cherryHit(0, hasBird), cherryHit(1, hasBird), cherryHit(2)],
      },
      {
        say: "Her kuşa bir kiraz düştü. Dala dokun, kuşlar arayı açsın.",
        art: share(all, all, all),
        targets: [touchBranch()],
      },
      {
        say: "Araları açıldı. Yine her kuşun kirazı var. Şu kirazı sakla.",
        art: share(all, all, all, true),
        targets: [cherryHit(2)],
      },
      {
        say: "Bir kiraz kayboldu. Hangi kuşun kirazı yok?",
        art: missingCherry,
        targets: [birdHit(0, hasCherry), birdHit(1, hasCherry), birdHit(2)],
        solo: true,
      },
      {
        say: "Sarı kuş aç kaldı. Yaprağı kaldır. Altında ne var?",
        art: missingCherry + song(430),
        targets: [hit(close[2], 241, "Yaprak", "", 140, 135)],
      },
      {
        say: "Kirazı buldun! Şimdi ortadaki kuşa dokun. Uçsun.",
        art: share(all, all, all, true),
        targets: [birdHit(1)],
      },
      {
        say: "Bir kuş uçtu. Hangi kirazın kuşu yok?",
        art: share(pair, all, pair, true),
        targets: [cherryHit(0, hasBird), cherryHit(1), cherryHit(2, hasBird)],
        solo: true,
      },
      {
        say: "Fazla kirazı ayırdın. Şimdi her kuşun bir kirazı var.",
        art: share(pair, pair, pair, true),
        targets: [],
      },
    ],
  },
  391: {
    title: "Kuşları sayalım",
    steps: [
      {
        say: "Kuşları sayalım. Bu kuşa dokun. Altına bir taş koyalım.",
        art: countBirds(pair, []),
        targets: [birdHit(0)],
      },
      {
        say: "Bir kuş, bir taş. Aynı kuşa bir daha dokun.",
        art: countBirds(pair, [0]) + song(170),
        targets: [
          birdHit(0),
          birdHit(2, "Bu kuş daha ötmedi. Altında taş olan kuşa dokun."),
        ],
      },
      {
        say: "Aynı kuş. Bir taş yeter. Şimdi taşı olmayan kuşa dokun.",
        art:
          countBirds(pair, [0]) + disk(far[0], 233, 63, "none", "#b86725", 5),
        targets: [birdHit(0, hasStone), birdHit(2)],
      },
      {
        say: "Bir, iki. İki taş, iki kuş. Dala dokun, yeni bir kuş gelsin.",
        art: countBirds(pair, pair) + song(430),
        targets: [touchBranch()],
      },
      {
        say: "Yeni bir kuş geldi. Hangisini daha saymadık?",
        art: countBirds(all, pair),
        targets: [birdHit(0, hasStone), birdHit(1), birdHit(2, hasStone)],
        solo: true,
      },
      {
        say: "Bir, iki, üç! Üç kuşun da taşı var. Dala dokun, uçsunlar.",
        art: countBirds(all, all) + song(380),
        targets: [touchBranch()],
      },
      {
        say: "Kuşlar uçtu. Taşları kaldı. Hangi resimde taşlar kadar kuş var?",
        art: chooseBirds,
        targets: [
          hit(158, 210, "Üç kuşun resmi", "", 266, 149),
          hit(
            442,
            210,
            "İki kuşun resmi",
            "Bu resimde iki kuş var. Bir taş açıkta kaldı. Öbür resme bak.",
            266,
            149,
          ),
        ],
        solo: true,
      },
      {
        say: "Bir, iki, üç. Üç, daldaki bütün kuşların sayısı.",
        art: countBirds(all, all),
        targets: [],
      },
    ],
  },
  392: {
    title: "Bir geldi, bir gitti",
    steps: [
      {
        say: "Dalda iki kuş var. Uçan kuşa dokun. O da konsun.",
        art: perch(pair) + flight,
        targets: [hit(300, 216, "Uçan kuş", "", 145, 151)],
      },
      {
        say: "İki kuşa bir kuş katıldı. Bir, iki, üç! Yeni gelene dokun. Uçsun.",
        art: perch(all) + song(380),
        targets: [birdHit(1)],
      },
      {
        say: "Bir kuş gitti. Yine iki kuş var. İki kirazlı tabağı seç.",
        art: perch(pair) + dishes(1, 2),
        targets: [
          leftDish("Bir kiraz var. Bir kuş aç kalır. İki kirazlı tabağı bul."),
          rightDish(),
        ],
        solo: true,
      },
      {
        say: "Her kuşa bir kiraz. Şimdi sarı kuşa dokun. Uçsun.",
        art: sharedPlate(2),
        targets: [birdHit(2)],
      },
      {
        say: "Bir kuş kaldı. Hangi kirazın kuşu yok?",
        art: share([0], pair, [0], true),
        targets: [cherryHit(0, hasBird), cherryHit(2)],
        solo: true,
      },
      {
        say: "Bir kuş, bir kiraz. Dala dokun. Arkadaşı geri gelsin.",
        art: share([0], [0], [0], true),
        targets: [touchBranch()],
      },
      {
        say: "Bir kuş daha geldi. Ona da bir kiraz ver. Tek kirazlı tabağı seç.",
        art:
          perch(pair) +
          thread(far[0], far[0], 158) +
          at(92, 161, berry, 0.85) +
          plate(164, 257, 1, 0.76) +
          plate(436, 257, 2, 0.76),
        targets: [
          hit(164, 257, "Bir kiraz", "", 218, 112),
          hit(
            436,
            257,
            "İki kiraz",
            "Burada iki kiraz var. Yalnız bir kiraza ihtiyacımız var.",
            218,
            112,
          ),
        ],
        solo: true,
      },
      {
        say: "Bir kiraz daha ekledin. Bir, iki. İki kiraz, iki kuş.",
        art: sharedPlate(2),
        targets: [],
      },
    ],
  },
  393: {
    title: "Hiç kalmadı",
    steps: [
      {
        say: "İki kirazımız var. Bu kuşa dokun, kirazını yesin.",
        art: sharedPlate(2),
        targets: [birdHit(0)],
      },
      {
        say: "Birini yedi. Bir kiraz kaldı. Öteki kuşu da doyur.",
        art: sharedPlate(1) + song(170),
        targets: [
          birdHit(0, "Bu kuş yedi. Kirazın ipi hangi kuşa gidiyor?"),
          birdHit(2),
        ],
      },
      {
        say: "Son kirazı da yedi. Tabak boş kaldı. Boş tabağa dokun.",
        art: sharedPlate(0) + song(430),
        targets: [hit(300, 234, "Boş tabak", "", 262, 145)],
      },
      {
        say: "Hiç kiraz yok. Sıfır kiraz. Sıfırı böyle gösteririz. İşarete dokun.",
        art: plate(300, 226, 0) + zero(300, 84),
        targets: [hit(300, 84, "Sıfır", "", 128, 131)],
      },
      {
        say: "Sıfır bize tabağın boş olduğunu hatırlatsın. Tabağı örtelim. Dokun.",
        art: plate(152, 236, 0) + zero(152, 70),
        targets: [leftDish()],
      },
      {
        say: "Kapakların altında ne var? Sıfır yazan tabağı aç.",
        art: dishes(0, 0) + lid(152, 235) + covered + zero(152, 70),
        targets: [
          hit(152, 156, "Sıfır yazan kapak", "", 272, 292),
          hit(
            448,
            201,
            "İşaretsiz kapak",
            "İşaret yok. Altını henüz bilmiyoruz. Sıfırı bul.",
            272,
            204,
          ),
        ],
        solo: true,
      },
      {
        say: "Boş! Öbür kapağın altında ne var? Kaldırıp bakalım.",
        art: dishes(0, 0) + covered + zero(152, 70),
        targets: [hit(448, 201, "İşaretsiz kapak", "", 272, 204)],
      },
      {
        say: "Burada bir kiraz varmış. Kiraza dokun, öbür tabağa geçsin.",
        art: dishes(0, 1) + zero(152, 70),
        targets: [leftDish(noCherry), rightDish()],
      },
      {
        say: "Kiraz yer değiştirdi. Şimdi hangi tabağa sıfır yazalım?",
        art: dishes(1, 0) + zero(300, 70),
        targets: [leftDish(oneCherry), rightDish()],
        solo: true,
      },
      {
        say: "Sıfır yer değiştirdi. Çünkü şimdi bu tabakta hiç kiraz yok.",
        art: dishes(1, 0) + zero(448, 70),
        targets: [],
      },
    ],
  },
};
