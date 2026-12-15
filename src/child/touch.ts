import {
  type Stories,
  hit,
  bird,
  at,
  disk,
  box,
  line,
  stone,
  bowl,
  apple,
  dots,
  ink,
  teal,
  red,
  gold,
} from "./kit";

// The first target is alone. The same pebble stays on screen while the
// learner discovers that a touch can change what is in the bowl.
const hills = `<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#f9deaa"/><stop offset=".68" stop-color="#fff0cf"/></linearGradient>
<linearGradient id="sand" x2=".3" y2="1"><stop stop-color="#f8dcac"/><stop offset="1" stop-color="#f6ce90"/></linearGradient>
</defs><path fill="url(#sky)" d="M0 0h600v320H0z"/>
<circle cx="464" cy="73" r="40" fill="#f5b562"/>
<g fill="#fff4d4"><path d="M-11 85q8-11 34-11 8-18 33-14 14-30 37-22t24 22q21-2 34 12l41 12Z"/><path d="M362 75q0-9 34-11 7-23 34-10 20-2 32 11l53 10Z"/></g>
<path d="M0 140 89 61 153 137 196 113 265 155 396 141 492 88 548 110 600 51V197H0Z" fill="#e2ac77"/>
<path d="M62 124 89 61 153 137 196 113 265 155 97 161Z M492 88l-6 37-94 37Z M600 51l-27 98-91 36Z" fill="#c98055"/>
<path d="M0 112q73 6 107 30l89 6 78 15q100 13 150-7t82-17q38-28 94-29v124H0Z" fill="#9ea572"/>
<path d="M0 127q27 0 54 20 61 10 129 47H0ZM600 112q-44 0-88 37-72 7-103 41H600Z" fill="#62896a"/>
<path d="M0 170q83-20 208 6t212-1 180-17v162H0Z" fill="url(#sand)"/>
<g stroke="#734735" opacity=".8" fill="none" stroke-linecap="round" stroke-width="2.7"><path d="M146 46q9-1 13 7 5-10 14-9M180 28q6 0 10 5 3-7 10-6"/></g>
<g fill="#ad7146" opacity=".4"><ellipse cx="89" cy="278" rx="24" ry="3"/><ellipse cx="113" cy="284" rx="9" ry="2"/><ellipse cx="505" cy="253" rx="18" ry="2.5"/><ellipse cx="538" cy="251" rx="7" ry="2"/></g>
<path d="M0 274q21-1 53 21l-9-30q34 26 37 55H0ZM600 255q-35 21-39 48l-4-43q-17 10-16 43l-25-18 11 35h73Z" fill="#577c55"/>
<path d="M0 288q26-6 56 32H0ZM600 267q-17 11-29 53h29Z" fill="#305953"/>`;
const shade = (x: number, y: number, w: number) =>
  `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="10" fill="#86522d" opacity=".23"/>`;
const tray = (x: number, y: number, full: boolean, s = 1.5) =>
  bowl(x, y, full, s);
const single = (full: boolean) =>
  hills +
  tray(300, 226, full, 1.8) +
  (full
    ? ""
    : shade(300, 145, 40) +
      at(300, 75, '<g class="lifted">' + stone(0, 0, 1.48) + "</g>"));
const pair = (left: boolean, right: boolean) =>
  hills +
  tray(164, 213, left) +
  tray(436, 213, right) +
  (left && right ? "" : stone(300, 79, 1.35));
const full = "Burada zaten bir taş var. İçi boş olanı bul.";
const tapBowl = (x: number, y: number, miss = "") =>
  hit(x, y, miss ? "Taşlı kâse" : "Boş kâse", miss, 212, 146);
const pebble = hit(
  300,
  78,
  "Taş",
  "Taşı tutuyorsun. Şimdi boş kâseye dokun.",
  156,
  108,
);
const tile = (x: number, y: number, circle: boolean, color: string) =>
  at(
    x,
    y,
    circle
      ? disk(0, 5, 50, ink) +
          disk(0, 0, 50, color, ink, 4) +
          line("M-36-11Q-30-33-9-36", "#fff1c0", 6)
      : box(-46, -40, 92, 92, ink, 6) +
          box(-46, -46, 92, 92, color, 6, ink) +
          line("M-34-14V-34H-15", "#fff1c0", 6),
  );
const hole = (x: number, y: number) =>
  disk(x, y + 4, 58, "#dbac6a", "#99643d", 3) +
  disk(x, y, 52, "#654032") +
  disk(x, y + 5, 46, "#956040");
const shape = (leftRound: boolean, matched: boolean) =>
  hole(300, 78) +
  (matched ? tile(300, 78, true, teal) : "") +
  (matched ? "" : tile(leftRound ? 165 : 435, 230, true, teal)) +
  tile(leftRound ? 435 : 165, 230, false, teal);
const wrong = "Bu parçanın köşeleri dışarıda kalır. Yuvarlağı dene.";
const circleCue = `<g stroke="#fff5c0" stroke-linecap="round" stroke-width="4" stroke-dasharray="4 9" fill="none"><circle cx="300" cy="152" r="50"/></g>`;
export const touch: Stories = {
  388: {
    title: "Taş ve kâse",
    steps: [
      {
        say: "Bu bir taş. Taşa dokun.",
        art: hills + shade(300, 239, 104) + stone(300, 169, 2.72),
        targets: [hit(300, 168, "Taş", "", 234, 190)],
      },
      {
        say: "Taşı kaldırdın. Altındaki kap bir kâse. Kâseye dokun.",
        art: single(false),
        targets: [pebble, tapBowl(300, 224)],
      },
      {
        say: "Taş içine düştü. Kâse dolu. Taşa dokunup çıkar.",
        art: single(true),
        targets: [hit(300, 201, "Kâsedeki taş", "", 240, 172)],
      },
      {
        say: "Artık kâse boş. Kâseye dokun, taşı geri koy.",
        art: single(false),
        targets: [tapBowl(300, 224), pebble],
      },
      {
        say: "Bir kâse daha geldi. Boş kâseye de taş koyalım.",
        art: pair(true, false),
        targets: [tapBowl(164, 213, full), tapBowl(436, 213), pebble],
      },
      {
        say: "Her kâsede bir taş var. Kuşa dokun. Ona bir taş verelim.",
        art: pair(true, true) + bird(164, 95, 1.3),
        targets: [hit(164, 95, "Kuş", "", 165, 141)],
      },
      {
        say: "Kuşa bir taş verdik. Bu yeni taşı hangi kâseye koyalım?",
        art: pair(false, true),
        targets: [tapBowl(164, 213), tapBowl(436, 213, full), pebble],
        solo: true,
      },
      {
        say: "İki kâsede de birer taş var. Şimdi şu meyveye dokun. Bu bir elma.",
        art:
          hills +
          '<g class="new-pair">' +
          tray(164, 213, true) +
          "</g>" +
          tray(436, 213, true) +
          apple(300, 70, 1.18),
        targets: [hit(300, 70, "Elma", "", 135, 123)],
      },
      {
        say: "Bu kez kâselere elma koyuyoruz. Hangi kâse boş?",
        art:
          hills +
          tray(113, 212, false, 1.25) +
          apple(113, 179, 1.04) +
          tray(300, 212, false, 1.25) +
          tray(487, 212, false, 1.25) +
          apple(487, 179, 1.04) +
          apple(300, 69, 1.18),
        targets: [113, 300, 487].map((x) =>
          hit(
            x,
            204,
            x === 300 ? "Boş kâse" : "Elmalı kâse",
            x === 300 ? "" : "Burada bir elma var. Elması olmayan kâseye bak.",
            177,
            158,
          ),
        ),
        solo: true,
      },
      {
        say: "Her kâsede bir elma var. Hiçbiri boş kalmadı. Şimdi oka dokun.",
        art:
          hills +
          dots(
            3,
            (i) =>
              tray(113 + 187 * i, 212, false, 1.25) +
              apple(113 + 187 * i, 179, 1.04),
          ),
        targets: [],
      },
    ],
  },
  389: {
    title: "Hangi parça sığar?",
    steps: [
      {
        say: "Kenarına bak. Parmağınla çevresini dolaş. Sonra parçaya dokun.",
        art:
          at(300, 160, tile(0, 0, true, red), 2.12) +
          at(300, 160, at(-300, -152, circleCue), 2.45),
        targets: [hit(300, 160, "Yuvarlak parça", "", 265, 265)],
      },
      {
        say: "O parça yuvarlaktı. Şimdi bu parçanın sivri ucuna dokun.",
        art:
          at(300, 160, tile(0, 0, false, teal), 2.05) +
          disk(392, 68, 20, gold, ink),
        targets: [hit(392, 68, "İşaretli köşe", "", 120, 120)],
      },
      {
        say: "Burada kenar yön değiştiriyor. Bu bir köşe. Öteki köşeyi bul.",
        art:
          at(300, 160, tile(0, 0, false, teal), 2.05) +
          disk(392, 68, 16, gold, ink) +
          disk(208, 252, 19, gold, ink),
        targets: [
          hit(208, 252, "Alttaki köşe", "", 118, 116),
          hit(392, 68, "İlk köşe", "Onu bulmuştun. Diğer sarı noktaya bak."),
        ],
      },
      {
        say: "Bu şekle kare diyoruz. Kareyi şu yuvarlak deliğe koyalım.",
        art: hole(300, 78) + tile(300, 229, false, teal),
        targets: [
          hit(300, 229, "Kare", "", 154, 133),
          hit(300, 78, "Yuva", "", 154, 133),
        ],
      },
      {
        say: "Köşeler dışarıda kaldı. Kareye dokunup kaldır.",
        art:
          hole(300, 152) +
          tile(300, 152, false, teal) +
          circleCue +
          [-46, 46]
            .map((x) =>
              [-46, 46]
                .map((y) => disk(300 + x, 152 + y, 8, gold, ink))
                .join(""),
            )
            .join(""),
        targets: [hit(300, 152, "Kare", "", 170, 156)],
      },
      {
        say: "Şimdi köşesi olmayan parçayı dene.",
        art: shape(false, false),
        targets: [
          hit(435, 230, "Yuvarlak", "", 150, 142),
          hit(165, 230, "Kare", wrong, 150, 142),
        ],
      },
      {
        say: "Tam oturdu. Yuvarlağa dokunup çıkar.",
        art: shape(false, true),
        targets: [
          hit(300, 78, "Yuvasındaki yuvarlak", "", 145, 135),
          hit(165, 230, "Kare", "Kare aşağıda kaldı. Yuvaya bak.", 150, 142),
        ],
      },
      {
        say: "Bir parçanın rengi değişti. Şimdi hangisi sığar?",
        art:
          hole(300, 78) +
          tile(165, 230, true, red) +
          tile(435, 230, false, teal),
        targets: [
          hit(165, 230, "Kırmızı yuvarlak", "", 150, 142),
          hit(435, 230, "Yeşil kare", wrong, 150, 142),
        ],
        solo: true,
      },
      {
        say: "Rengi değişti. Kenarı hâlâ yuvarlak. Bu yüzden yine sığdı.",
        art:
          hole(300, 78) +
          tile(300, 78, true, red) +
          tile(435, 230, false, teal),
        targets: [],
      },
    ],
  },
};
