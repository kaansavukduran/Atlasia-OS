import {
  type Stories,
  at,
  apple,
  disk,
  box,
  line,
  dots,
  hit,
  stone,
} from "./kit";
import { stick } from "./memory";

// Through the same tip of the stick, a steeper ray reaches the ground sooner.
const sun = (x: number, y: number) =>
  at(
    x,
    y,
    dots(
      10,
      (i) =>
        `<g transform="rotate(${36 * i})">${line("M0 -37v-10", "#ce7026", 6)}</g>`,
    ) +
      disk(0, 0, 30, "#ffcd46", "#cf6629", 4) +
      line("M-18-8Q-13-18-4-19", "#fff1b8", 6),
  );
function daylight(high: boolean, lit = true) {
  const [x, y] = high ? [179, 59] : [86, 130];
  const end = 260 + ((260 - x) * 74) / (177 - y);
  return (
    box(14, 7, 572, 304, "#c6e8e1", 24, "#66968d") +
    `<path d="M15 212Q108 149 257 204T585 176V290Q585 310 564 310H37Q15 310 15 288Z" fill="#9bb96b"/>` +
    line("M48 234l10 7 3-19m488 47 6-16m-7 11-9-7", "#62793b", 5) +
    (lit
      ? box(260, 238, end - 260, 26, "#3a544a", 12) +
        line(`M${x} ${y}L${end} 251`, "#ffef97", 6)
      : "") +
    stick(260, 214, 0.8) +
    (lit ? sun(x, y) : "")
  );
}
const skies = (highFirst: boolean) =>
  at(5, 79, daylight(highFirst), 0.49) +
  at(301, 79, daylight(!highFirst), 0.49);
const picture = (left: boolean, miss = "") =>
  hit(
    left ? 152 : 448,
    157,
    left ? "Soldaki resim" : "Sağdaki resim",
    miss,
    284,
    160,
  );

// The gold disks keep the token design from the fruit market.
const coin = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    disk(0, 3, 25, "#ad6928", "#71401c") +
      disk(0, 0, 25, "#ffd264", "#71401c") +
      disk(0, 0, 17, "none", "#c58031", 3) +
      disk(0, 0, 6, "#c58031") +
      line("M-17-6Q-13-16-5-17", "#fff1b8", 4),
    s,
  );

const card = (x: number, y: number, w: number) =>
  box(x - w / 2, y - 56, w, 112, "#fffcf0", 20, "#90603f");
const row = (
  n: number,
  x: number,
  y: number,
  draw: (x: number, y: number, s: number) => string,
  s = 1,
  gap = 70,
) => dots(n, (i) => draw(x + (i - (n - 1) / 2) * gap, y, s));
const coins = (n: number, x: number, y: number) => row(n, x, y, coin, 1.14);
const choices = (a: number, b: number, draw = coins) =>
  card(151, 248, 252) +
  draw(a, 151, 248) +
  card(449, 248, 252) +
  draw(b, 449, 248);
const option = (left: boolean, label: string, miss = "") =>
  hit(left ? 151 : 449, 248, label, miss, 256, 124);
const pending = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="34" fill="#b97949" stroke="#6c3718" stroke-width="4" stroke-dasharray="8 5"/>` +
  disk(x, y, 23, "#945133");
const debt = (n: number, paid: number) =>
  box(156, 26, 288, 122, "#edb96f", 28, "#834a23") +
  dots(n, (i) => {
    const x = 300 + (i - (n - 1) / 2) * 104;
    return pending(x, 87) + (i < paid ? coin(x, 87, 1.19) : "");
  });
const returnCoins = (n: number, paid: number) =>
  debt(n, paid) +
  card(300, 242, 273) +
  (paid === n ? "" : coin(300, 241, 1.36));
const goldHit = hit(300, 242, "Pul", "", 136, 120);
const emptyTray = hit(300, 242, "Boş tabak", "", 274, 120);

// A hidden pile is still the same pile once we remove a visible pair.
const sack = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    `
  <path d="M-19-27Q-40-60-26-56L-11-51L0-59L17-51L28-56Q37-53 18-27C69 49 38 51 0 51S-68 42-19-27Z" fill="#df9953" stroke="#743d22" stroke-width="4"/>
  <path d="M-27 1Q-52 43 0 40Q-28 34-27 1" fill="#c37a39"/>
  <path d="M-10-47L-6-26M16-45L7-27M-6-18L-12-10M9-16L14-5" stroke="#995126" stroke-width="5" stroke-linecap="round"/>
  <rect x="-24" y="-28" width="48" height="12" rx="6" fill="#2b8478" stroke="#154a45" stroke-width="3"/>`,
  );
const stones = (n: number, x: number, y: number) => row(n, x, y, stone, 0.82);
const table = (a: string, b: string) =>
  card(300, 83, 440) + a + card(300, 235, 440) + b;
const covered = sack(238, 84, 0.89);
const top = covered + stone(414, 83, 1);
const bottom = stones(2, 238, 235) + stone(414, 235, 1);
const uncovered = stones(2, 238, 83);
const matches = line("M203 112V207M273 112V207", "#2a8376", 6);
const secretHit = hit(238, 83, "Torba", "", 146, 122);
const loose = hit(414, 83, "Torbanın yanındaki taş", "", 122, 122);
const packets = (n: number, x: number, y: number) =>
  row(n, x, y, sack, 0.7, 80);
const trade = (n: number, paid: number) =>
  dots(paid, (i) =>
    line(`M${300 + (i - (n - 1) / 2) * 125} 116v90`, "#277b70", 6),
  ) +
  row(n, 300, 76, sack, 1.05, 125) +
  dots(paid, (i) => coin(300 + (i - (n - 1) / 2) * 125, 235, 1.52));

export const market: Stories = {
  408: {
    title: "Çubuğun gölgesi",
    steps: [
      {
        say: "Çubuğu yere diktik. Çubuğa dokun, güneş doğsun.",
        art: daylight(false, false),
        targets: [hit(260, 212, "Çubuk", "", 105, 117)],
      },
      {
        say: "Çubuk güneşin ışığını kesiyor. Koyu yer onun gölgesi. Gölgeye dokun.",
        art: daylight(false),
        targets: [hit(401, 251, "Gölge", "", 251, 104)],
      },
      {
        say: "Gölge uzun. Güneşe dokun. Biraz yükselsin.",
        art: daylight(false) + disk(531, 251, 22, "none", "#ac6225", 5),
        targets: [hit(86, 130, "Güneş", "", 123, 123)],
      },
      {
        say: "Güneş yükseldi. Gölge kısaldı. Şimdi gölgeye dokun.",
        art: daylight(true),
        targets: [hit(293, 251, "Kısa gölge", "", 110, 108)],
      },
      {
        say: "İki resimde de çubuk aynı. Hangi resimde gölge daha uzun?",
        art: skies(true),
        targets: [
          picture(
            true,
            "Burada gölge çubuğun dibinde bitiyor. Uzağa uzananı bul.",
          ),
          picture(false),
        ],
        solo: true,
      },
      {
        say: "Şimdi gölgenin kısa olduğu resmi bul.",
        art: skies(true),
        targets: [
          picture(true),
          picture(false, "Gölge uzağa uzanıyor. Çubuğun dibinde kalanı ara."),
        ],
        solo: true,
      },
      {
        say: "Çubuk hep aynı boyda kaldı. Güneş yükselince gölgesi kısaldı.",
        art: daylight(true),
        targets: [],
      },
    ],
  },
  409: {
    title: "Geri vereceğim pul",
    steps: [
      {
        say: "Arkadaşın sana bir pul verdi. Sonra geri vereceksin. Pulu al.",
        art: coin(300, 159, 2.8),
        targets: [hit(300, 159, "Pul", "", 180, 180)],
      },
      {
        say: "Geri vereceğin pula borç diyoruz. Şimdi bu pulla elmayı al.",
        art: apple(300, 84, 1.51) + card(300, 242, 273) + coin(300, 241, 1.36),
        targets: [hit(300, 84, "Elma", "", 153, 145)],
      },
      {
        say: "Pulun gitti. Borcunu unutma diye bir boş yer bıraktık. Ona dokun.",
        art: debt(1, 0) + card(300, 242, 273),
        targets: [hit(300, 87, "Boş yer", "", 126, 120)],
      },
      {
        say: "Bir pul kazandın. Ona dokun, arkadaşına geri ver.",
        art: returnCoins(1, 0),
        targets: [goldHit],
      },
      {
        say: "Pulunu verdin. Borcun sıfır. Tabak da boş. Tabağa dokun.",
        art: returnCoins(1, 1),
        targets: [emptyTray],
      },
      {
        say: "Bu kez iki pul borcun var. Elindeki tek pulu geri ver.",
        art: returnCoins(2, 0),
        targets: [goldHit],
      },
      {
        say: "Birini verdin. Geriye kaç pul borcun kaldı?",
        art: debt(2, 1) + choices(2, 1),
        targets: [
          option(
            true,
            "İki pul",
            "Bir yeri doldurdun. Sadece boş kalan yeri say.",
          ),
          option(false, "Bir pul"),
        ],
        solo: true,
      },
      {
        say: "Bir pul daha kazandın ve onu da geri verdin. Borcun sıfır oldu.",
        art: returnCoins(2, 2),
        targets: [],
      },
    ],
  },
  410: {
    title: "Torbada kaç taş var?",
    steps: [
      {
        say: "Her iki sırada da üç taş var. Şu taşların üstünü örtelim. Dokun.",
        art: table(uncovered + stone(414, 83, 1), bottom),
        targets: [hit(238, 83, "Örtülecek taşlar", "", 156, 121)],
      },
      {
        say: "Bazı taşları torbaya koyduk. Torbanın yanındaki taşı al.",
        art: table(top, bottom),
        targets: [
          loose,
          hit(
            238,
            83,
            "Torba",
            "Taşlar burada saklı. Torbanın dışında kalan taşı al.",
            147,
            118,
          ),
        ],
      },
      {
        say: "İki sırada yine aynı sayıda taş olsun. Alttan da bir taş al.",
        art: table(covered, bottom),
        targets: [hit(414, 235, "Bir taş", "", 122, 122)],
      },
      {
        say: "Torbada da alttaki kadar taş var. Alttaki taşlara dokun.",
        art: table(covered, stones(2, 238, 235)),
        targets: [hit(238, 235, "Alttaki taşlar", "", 157, 122)],
      },
      {
        say: "Şimdi düşün. Torbayı açtığımızda kaç taş çıkacak?",
        art: sack(300, 86, 1.1) + choices(2, 3, stones),
        targets: [
          option(true, "İki taş"),
          option(
            false,
            "Üç taş",
            "Üç taş vardı. Bir taşı torbanın yanından aldın. Kaç taş kaldı?",
          ),
        ],
        solo: true,
      },
      {
        say: "İki taş bekliyoruz. Torbaya dokun. Açıp bakalım.",
        art: table(covered, stones(2, 238, 235)),
        targets: [secretHit],
      },
      {
        say: "İki taş! Her sıradan birer taş alınca kalanlar yine birbirine eş oldu.",
        art: table(uncovered, stones(2, 238, 235)) + matches,
        targets: [],
      },
    ],
  },
  411: {
    title: "Pazarda bir torba",
    steps: [
      {
        say: "Pazarda bu torbayı almak için bir pul veriyoruz. Pula dokun.",
        art: trade(1, 1),
        targets: [goldHit],
      },
      {
        say: "Aynı torbadan bir tane daha aldık. Hangi torbanın pulu eksik?",
        art: trade(2, 1),
        targets: [
          hit(
            237,
            77,
            "İlk torba",
            "Bu torbanın ipi pula gidiyor. İpi olmayanı bul.",
            122,
            133,
          ),
          hit(363, 77, "Yeni torba", "", 122, 133),
        ],
        solo: true,
      },
      {
        say: "İki torba, iki pul. Bir torba daha gelsin. Torbalara dokun.",
        art: trade(2, 2),
        targets: [hit(300, 78, "İki torba", "", 260, 134)],
      },
      {
        say: "Her torba bir pul. Üç torba için toplam kaç pul verelim?",
        art: trade(3, 0) + choices(2, 3),
        targets: [
          option(
            true,
            "İki pul",
            "İki pul verirsen bir torba açıkta kalır. Her torba için bir pul say.",
          ),
          option(false, "Üç pul"),
        ],
        solo: true,
      },
      {
        say: "Üç torba için üç pul verdin. Torbalara dokun. Eve götürelim.",
        art: trade(3, 3),
        targets: [hit(300, 78, "Üç torba", "", 385, 139)],
      },
      {
        say: "Ertesi gün pazara iki pul getirdin. Kaç torba alabilirsin?",
        art: row(2, 300, 82, coin, 1.45, 107) + choices(2, 3, packets),
        targets: [
          option(true, "İki torba"),
          option(
            false,
            "Üç torba",
            "Üç torba için üç pul gerekir. Senin iki pulun var.",
          ),
        ],
        solo: true,
      },
      {
        say: "İki pul, iki torba. Bir torbanın kaç pul ettiğini bilmek işe yaradı.",
        art: trade(2, 2),
        targets: [],
      },
    ],
  },
};
