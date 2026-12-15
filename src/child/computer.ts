import {
  type Stories,
  hit,
  at,
  disk,
  box,
  line,
  stone,
  bowl,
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

// A picture inside the screen is a copy. The one in the drawer can be
// retrieved even after the child clears the screen.
const paper = "#fffcf1",
  wood = "#8b4b2f";
const tile = (x: number, y: number, inside: string, w = 120, h = 106) =>
  box(x - w / 2, y - h / 2 + 6, w, h, "#dba972", 18) +
  box(x - w / 2, y - h / 2, w, h, paper, 18, wood) +
  at(x, y, inside);
const stones = (n: number) =>
  dots(n, (i) => stone(90 * (i - (n - 1) / 2), 0, 1.03));
const screen = (n: number, awake = true) =>
  box(-136, -75, 272, 150, "#13584f", 27, ink) +
  box(-136, -81, 272, 150, teal, 27, ink) +
  box(-116, -65, 232, 118, awake ? "#d3efdf" : "#435355", 20, ink) +
  line("M-103-36Q-103-54-85-54H-55", paper, 6) +
  disk(102, 61, 4, awake ? gold : "#302d2a") +
  stones(n);
const desk = (n: number, saved = false, awake = true) =>
  at(300, 115, screen(n, awake)) +
  box(162, 202, 276, 88, "#b87445", 13, wood) +
  box(172, 208, 256, 68, "#edb16c", 10, wood) +
  box(269, 253, 62, 13, wood, 6) +
  (saved ? at(300, 231, stones(2), 0.55) : "");
const touchScreen = (miss = "") => hit(300, 110, "Ekran", miss, 235, 118);
const drawer = hit(300, 245, "Resmi saklayan çekmece", "", 278, 112);
const yellowKey = (x: number, y: number) =>
  disk(x, y + 6, 51, wood, ink) +
  disk(x, y, 51, gold, ink) +
  disk(x, y, 40, "#ffcd65", wood) +
  line(`M${x - 26} ${y - 10}q5-17 23-18`, paper, 5);

function lamp(x: number, y: number, on: boolean) {
  return at(
    x,
    y,
    (on
      ? dots(
          8,
          (i) =>
            `<g transform="rotate(${i * 45})">${line("M0-33v-7", "#bd611f", 4)}</g>`,
        )
      : "") +
      disk(0, 0, 26, on ? gold : "#384453", ink, 4) +
      (on ? disk(0, 0, 16, "#ffec93") : "") +
      line("M-15-6Q-11-15-4-16", on ? paper : "#9ea9ad", 4),
  );
}
// The paired lights encode an instruction only in this toy computer.
const code = (x: number, add: boolean) =>
  tile(x, 241, lamp(-47, 0, add) + lamp(47, 0, !add), 208, 104);
const program = (n: number) => at(300, 89, screen(n));
const leftLit = hit(161, 241, "İlk ışık yanıyor", "", 208, 104);
const rightLit = hit(439, 241, "İkinci ışık yanıyor", "", 208, 104);

const flower = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    dots(
      6,
      (i) =>
        `<g transform="rotate(${i * 60})">${disk(0, -22, 15, "#e38fac", ink, 2.5)}</g>`,
    ) +
      disk(0, 0, 17, gold, ink) +
      disk(-6, -6, 5, cream),
    s,
  );
type Guest = "plain" | "leaf" | "flower";
const guest = (x: number, y: number, kind: Guest = "plain", s = 1) =>
  at(
    x,
    y,
    bird(0, 0, 1.22) +
      (kind === "flower"
        ? flower(11, -47, 0.55)
        : kind === "leaf"
          ? leaf(24, -45, 0.64)
          : ""),
    s,
  );
const grass =
  line("M18 242H582", "#928453", 6) +
  dots(5, (i) =>
    at(
      38 + i * 125,
      253 + (i % 2) * 15,
      line("M-8-5 0 2V-9M0 2 9-5", "#69874c", 4),
    ),
  );
function house(open: boolean, inside = false) {
  return at(
    478,
    159,
    box(-83, -60, 166, 142, "#f2bf73", 7, wood) +
      `<path d="M-102-51L-10-119Q0-127 10-119L102-51Z" fill="${red}" stroke="${wood}" stroke-width="5" stroke-linejoin="round"/>` +
      line("M-71-62l67-49", "#ffb578", 5) +
      box(-57, -34, 114, 115, open ? "#452c27" : teal, 7, ink) +
      (open
        ? line("M-57-30V80H57", "#865834", 6)
        : line("M-26-29V75M0-29V75M26-29V75", "#175e52", 4) +
          disk(37, 29, 8, gold, ink)) +
      (inside ? guest(0, 39, "plain", 0.94) : ""),
  );
}
const porch = (lit: boolean, open: boolean, inside = false) =>
  grass +
  house(open, inside) +
  at(300, 76, lamp(0, 0, lit), 1.45) +
  (inside ? "" : guest(141, 178, "plain", 1.44));
const door = hit(478, 182, "Kuş evinin kapısı", "", 118, 118);
const roofLight = hit(300, 76, "Lamba", "", 118, 118);
const doorChoice = (on: boolean) => at(4, 84, house(on), 0.78);
const choices = (lit: boolean) =>
  at(300, 66, lamp(0, 0, lit), 1.42) +
  at(-190, 0, doorChoice(false)) +
  at(38, 0, doorChoice(true));
const shut = (miss = "") => hit(187, 197, "Kapalı kapı", miss, 185, 185);
const open = (miss = "") => hit(415, 197, "Açık kapı", miss, 185, 185);

function queue(joined: number, served: number, arriving?: Guest) {
  const guests: Guest[] = ["plain", "leaf", "flower"];
  return (
    grass +
    house(joined === 3) +
    guests
      .slice(served, joined)
      .map((who, i) => guest(319 - 120 * i, 194, who, 1.07))
      .join("") +
    (arriving ? guest(69, 91, arriving, 1.15) : "")
  );
}
const arrived = (label: string) => hit(69, 78, label, "", 125, 134);

type Food = "empty" | "stone" | "apple";
const dish = (x: number, y: number, food: Food, s = 1) =>
  at(
    x,
    y,
    bowl(0, 0, food === "stone") +
      (food === "apple" ? apple(0, -20, 0.81) : ""),
    s,
  );
const serve = (x: number, who: Guest, food?: Food) =>
  guest(x - 43, 84, who, 0.92) + (food ? dish(x + 44, 94, food, 0.77) : "");
const bowlIcon = bowl(0, 0, false, 0.78);
const fruitIcon = apple(0, 0);
const rockIcon = stone(0, 0);
const flowerIcon = flower(0, 0);
const instruction = (y: number, food: "apple" | "stone", withResult = true) =>
  tile(104, y, bowlIcon) +
  line(`M185 ${y}h42l-13-13m13 13-13 13`, wood, 6) +
  tile(306, y, food === "apple" ? fruitIcon : rockIcon) +
  (withResult
    ? line(`M391 ${y}h28l-13-13m13 13-13 13`, wood, 6) +
      dish(513, y + 9, food, 1.06)
    : "");
const meal = (kind: Food | undefined) =>
  guest(215, 102) + (kind ? dish(365, 105, kind, 1.16) : "");
const petalKey = tile(300, 243, flowerIcon);
const pressFlower = hit(300, 243, "Çiçek", "", 120, 106);
const fixed = (food: Food | undefined) => meal(food) + petalKey;

export const computer: Stories = {
  440: {
    title: "Taşlar nerede kaldı?",
    steps: [
      {
        say: "Bu bir bilgisayar. Ona bir iş vereceğiz. Önce büyük cama dokun.",
        art: desk(0, false, false),
        targets: [touchScreen()],
      },
      {
        say: "Bu cam onun ekranı. Bilgisayara bir taş gösterelim. Taşa dokun.",
        art: desk(0) + tile(78, 112, stone(0, 0, 1.22)),
        targets: [hit(78, 112, "Taş", "", 120, 106)],
      },
      {
        say: "Taşın resmi ekranda. Bir taş daha eklemesi için düğmeye bas.",
        art: desk(1) + yellowKey(517, 110),
        targets: [hit(517, 110, "Sarı düğme", "", 118, 120)],
      },
      {
        say: "Bir taş daha ekledi. İki oldu. Resmi saklamak için çekmeceye dokun.",
        art: desk(2),
        targets: [drawer],
      },
      {
        say: "Resmi alta sakladık. Şimdi ekrandaki taşlara dokunup onları sil.",
        art: desk(2, true),
        targets: [
          touchScreen(),
          hit(
            300,
            244,
            "Çekmece",
            "Burası resmi saklıyor. Üstteki ekrana dokun.",
            272,
            102,
          ),
        ],
      },
      {
        say: "Ekran boş. Taşları yeniden görmek için nereye dokunursun?",
        art: desk(0, true),
        targets: [
          touchScreen("Ekrandan sildik. Resmi nereye saklamıştık?"),
          drawer,
        ],
        solo: true,
      },
      {
        say: "İki taş geri geldi! Bilgisayarda bilgiyi saklayan yere bellek denir.",
        art: desk(2, true),
        targets: [],
      },
    ],
  },
  444: {
    title: "Bir ışıkla iş ver",
    steps: [
      {
        say: "Bilgisayara ne yapacağını söyleriz. Buna komut deriz. Taş kartına dokun.",
        art: program(1) + tile(300, 241, rockIcon),
        targets: [hit(300, 241, "Bir taş ekle", "", 120, 106)],
      },
      {
        say: "Kart, taş ekle diyor. Makinemiz ışıkları anlar. Işıklara dokun.",
        art:
          program(1) +
          tile(140, 241, rockIcon) +
          line("M223 241h45l-13-13m13 13-13 13", wood, 6) +
          code(402, true),
        targets: [hit(402, 241, "Işık çifti", "", 208, 104)],
      },
      {
        say: "Bu ışık tek başına yanınca bir taş eklesin. Yanan ışığa dokun.",
        art: program(1) + code(300, true),
        targets: [
          hit(253, 241, "Yanan ışık"),
          hit(
            353,
            241,
            "Sönük ışık",
            "Bu karanlık. Çevresine ışık saçanı bul.",
          ),
        ],
      },
      {
        say: "İki taş oldu. Öteki ışık tek başına yanınca silsin. Ona dokun.",
        art: program(2) + code(300, false),
        targets: [
          hit(247, 241, "Sönük ışık", "Bu ışık sönük. Yananı bul."),
          hit(347, 241, "Yanan ışık"),
        ],
      },
      {
        say: "Taşlar silindi. Hangisi yeniden bir taş ekler?",
        art: program(0) + code(161, true) + code(439, false),
        targets: [
          leftLit,
          {
            ...rightLit,
            miss: "Bu ışık taşları siliyordu. Taş ekleyen ışığı hatırla.",
          },
        ],
        solo: true,
      },
      {
        say: "Taş geldi. Ekran gibi elle tutulur parçalara donanım deriz. Ekrana dokun.",
        art: program(1) + code(300, true),
        targets: [hit(300, 83, "Ekran", "", 236, 118)],
      },
      {
        say: "Bilgisayara ne yapacağını söyleyen komutlar yazılımı oluşturur.",
        art: program(1) + code(161, true) + code(439, false),
        targets: [],
      },
    ],
  },
  446: {
    title: "Kuş evinin kapısı",
    steps: [
      {
        say: "Kuş evine girmek istiyor. Kapıyı bul.",
        art: porch(false, false),
        targets: [door],
      },
      {
        say: "Bilgisayara bir kural verelim. Işık yanarsa kapıyı aç. Işığı yak.",
        art: porch(false, false),
        targets: [roofLight],
      },
      {
        say: "Işık yandı. Şimdi kapıya dokun ve kuşu içeri al.",
        art: porch(true, false),
        targets: [door],
      },
      {
        say: "Kuş içeride. Işık sönerse kapıyı kapat. Işığı söndür.",
        art: porch(true, true, true),
        targets: [roofLight],
      },
      {
        say: "Işık söndü. Şimdi kapı nasıl durmalı?",
        art: choices(false),
        targets: [
          shut(),
          open("Bu kapı açık. Işık sönünce kapıyı kapatıyorduk."),
        ],
        solo: true,
      },
      {
        say: "Işık yeniden yandı. Bilgisayar şimdi hangi kapıyı göstermeli?",
        art: choices(true),
        targets: [shut("Bu kapı kapalı. Işık yanınca ne yapıyorduk?"), open()],
        solo: true,
      },
      {
        say: "Işık yandığı için bilgisayar kapıyı açtı. Verdiğimiz kurala uydu.",
        art: porch(true, true, true),
        targets: [],
      },
    ],
  },
  448: {
    title: "Şimdi sıra kimde?",
    steps: [
      {
        say: "Yemek zamanı! İlk kuş geldi. Ona dokun, kapının önünde beklesin.",
        art: queue(0, 0, "plain"),
        targets: [arrived("İlk kuş")],
      },
      {
        say: "Başında yaprak olan kuş da geldi. Ona dokun, arkada beklesin.",
        art: queue(1, 0, "leaf"),
        targets: [arrived("Yapraklı kuş")],
      },
      {
        say: "Çiçekli kuş geldi. Ona dokun, o da sıranın sonuna geçsin.",
        art: queue(2, 0, "flower"),
        targets: [arrived("Çiçekli kuş")],
      },
      {
        say: "Kapı açıldı. İlk gelen önce girsin. Kim önce gelmişti?",
        art: queue(3, 0),
        targets: [
          hit(
            79,
            175,
            "Çiçekli kuş",
            "Çiçekli kuş en son geldi. Kapıya en yakın kuşu bul.",
            110,
            134,
          ),
          hit(
            199,
            175,
            "Yapraklı kuş",
            "Bu kuşun önünde bekleyen bir kuş var.",
            110,
            134,
          ),
          hit(319, 175, "Başında bir şey olmayan kuş", "", 110, 134),
        ],
        solo: true,
      },
      {
        say: "İlk kuş içeri girdi. Şimdi sıra kimde?",
        art: queue(3, 1),
        targets: [
          hit(
            199,
            175,
            "Çiçekli kuş",
            "Çiçekli kuştan önce kim gelmişti?",
            110,
            134,
          ),
          hit(319, 175, "Yapraklı kuş", "", 110, 134),
        ],
        solo: true,
      },
      {
        say: "Yapraklı kuş da girdi. Son kuşu içeri al.",
        art: queue(3, 2),
        targets: [hit(319, 175, "Çiçekli kuş", "", 110, 134)],
      },
      {
        say: "Bilgisayar da işleri böyle sıraya koyarsa ilk gelen işi önce yapar.",
        art:
          at(300, 160, screen(0), 1.75) +
          guest(172, 165, "flower", 0.99) +
          guest(300, 165, "leaf", 0.99) +
          guest(428, 165),
        targets: [],
      },
    ],
  },
  455: {
    title: "Çiçek deyince",
    steps: [
      {
        say: "Her kuşa yemek vereceğiz. Önce bir kâse getir. Kâseye dokun.",
        art: meal(undefined) + tile(300, 243, bowlIcon),
        targets: [hit(300, 243, "Kâse", "", 120, 106)],
      },
      {
        say: "Şimdi içine bir elma koy. Elmaya dokun.",
        art: meal("empty") + tile(300, 243, fruitIcon),
        targets: [hit(300, 243, "Elma", "", 120, 106)],
      },
      {
        say: "Kâse getir, elma koy. Bu iki işe bir ad verelim. Çiçeğe dokun.",
        art: instruction(79, "apple") + petalKey,
        targets: [pressFlower],
      },
      {
        say: "Adı Çiçek. Yeni bir kuş geldi. Çiçeğe bir kez dokun.",
        art: serve(104, "plain", "apple") + serve(302, "leaf") + petalKey,
        targets: [pressFlower],
      },
      {
        say: "Kâse de elma da geldi. Son kuşa ikisini birden hangi resim getirir?",
        art:
          serve(104, "plain", "apple") +
          serve(302, "leaf", "apple") +
          serve(496, "flower") +
          tile(124, 243, bowlIcon) +
          tile(300, 243, fruitIcon) +
          tile(476, 243, flowerIcon),
        targets: [
          hit(
            124,
            243,
            "Boş kâse",
            "Bu, yalnızca kâseyi getirir. İki işe hangi adı vermiştik?",
            120,
            106,
          ),
          hit(
            300,
            243,
            "Elma",
            "Bu, yalnızca elmayı getirir. İki işe hangi adı vermiştik?",
            120,
            106,
          ),
          hit(476, 243, "Çiçek", "", 120, 106),
        ],
        solo: true,
      },
      {
        say: "Çiçek deyince iki işi de yaptı. Aynı tarifi tekrar kullandık.",
        art:
          serve(104, "plain", "apple") +
          serve(302, "leaf", "apple") +
          serve(496, "flower", "apple") +
          tile(125, 243, flowerIcon) +
          line("M202 243h39l-12-12m12 12-12 12", wood, 6) +
          tile(322, 243, bowlIcon) +
          tile(469, 243, fruitIcon),
        targets: [],
      },
    ],
  },
  462: {
    title: "Elma nereye gitti?",
    steps: [
      {
        say: "Kuş acıktı. Bizim yemek tarifini çalıştırmak için çiçeğe dokun.",
        art: fixed(undefined),
        targets: [pressFlower],
      },
      {
        say: "Elma beklerken kâseye taş geldi! Taşa dokun.",
        art: fixed("stone"),
        targets: [hit(365, 87, "Kâsedeki taş", "", 138, 122)],
      },
      {
        say: "Dün elma gelmişti. Bak, dün sakladığımız tarif. Elmayı bul.",
        art: instruction(81, "apple"),
        targets: [hit(306, 81, "Tarifteki elma", "", 120, 106)],
      },
      {
        say: "Üstte dünün tarifi, altta bugünün. Altta hangi resim değişmiş?",
        art: instruction(81, "apple") + instruction(234, "stone"),
        targets: [
          hit(
            104,
            234,
            "Bugünkü kâse",
            "İki kâse de aynı. Elmanın yerine ne gelmiş?",
            120,
            106,
          ),
          hit(306, 234, "Bugünkü taş", "", 120, 106),
        ],
        solo: true,
      },
      {
        say: "Kâseye taş yerine ne koyalım?",
        art:
          meal("empty") + tile(185, 234, rockIcon) + tile(415, 234, fruitIcon),
        targets: [
          hit(
            185,
            234,
            "Taş",
            "Taş koyunca kâseye taş geldi. Kuşun yiyeceğini bul.",
            120,
            106,
          ),
          hit(415, 234, "Elma", "", 120, 106),
        ],
        solo: true,
      },
      {
        say: "Tarifi düzelttin. İşe yaradı mı? Çiçeğe dokunup dene.",
        art: instruction(81, "apple", false) + petalKey,
        targets: [pressFlower],
      },
      {
        say: "Kâsede elma var! Eski tarife bakınca neyin değiştiğini buldun.",
        art: fixed("apple"),
        targets: [],
      },
    ],
  },
};
