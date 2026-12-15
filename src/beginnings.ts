import { move, picture, type Activity, type Frame, type Move } from "./play";

// The same control index is used by the drawing and by its accessible button.
// All state, including an imported session, is reduced to the scene's domain.
const int = (value: number, max: number, fallback = 0) =>
  Number.isInteger(value) && value >= 0 && value <= max ? value : fallback;
const many = (n: number, draw: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");
const location = ["Soldaki", "Ortadaki", "Sağdaki"];
const green = "#245d56",
  clay = "#ab4f33",
  honey = "#ecab58",
  sand = "#dec395";
const put = (x: number, y: number, shape: string, scale = 1) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${shape}</g>`;
const tap = (
  i: number,
  x: number,
  y: number,
  w: number,
  h: number,
  shape: string,
) =>
  `<g data-move="${i}" style="cursor:pointer"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>${shape}</g>`;
const dot = (x: number, y: number, r: number, color = green) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const chip = (x: number, y: number, color = green, r = 19) =>
  dot(x, y + 2, r, "#4a382e") +
  dot(x, y - 1, r, color) +
  `<circle cx="${x}" cy="${y - 1}" r="${r * 0.7}" fill="none" stroke="#f9ebcb" stroke-width="2"/>`;
const slot = (x: number, y: number, r: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" stroke="#8c7054" stroke-width="2" fill="none" stroke-dasharray="5 5"/>`;
const stroke = (d: string, color = green, w = 4) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const slab = (x: number, y: number, w: number, h: number, fill = "#fffaeb") =>
  `<rect x="${x}" y="${y}" rx="14" width="${w}" height="${h}" fill="${fill}" stroke="#ac855f" stroke-width="2"/>`;
const marks = (x: number, y: number, n: number) =>
  many(n, (i) => stroke(`M${x + i * 20} ${y + 16}l6-32`, "#71422f", 5));
const count = (mask: number) =>
  (mask & 1) + ((mask >> 1) & 1) + ((mask >> 2) & 1);
const frame = (
  inner: string,
  note: string,
  controls: Move[],
  example?: number,
  speak = note,
  height = 198,
): Frame => ({
  art: picture(inner, 420, height),
  note,
  controls,
  step: example === undefined ? undefined : controls[example].next,
  speak,
});

const landscape = `<circle cx="303" cy="56" r="38" fill="#ee955e"/>
<path d="M0 95L43 71 68 74 124 33 192 88 246 66 297 84 359 35 420 94V147H0Z" fill="#dbba8c"/>
<path d="M0 112L60 85 146 109 205 87 257 102 292 89 342 100 420 77V138Q310 96 223 127T0 128Z" fill="#97a996"/>
<path d="M0 150Q124 106 242 132T420 127V205Q175 180 0 215Z" fill="#e4cca7"/>
<path d="M155 28l7 4 7-6m15 15 5 4 7-6m171 61v24m0-12 11-11m-11 16-9-10M34 108v21m-8-12 8 6 6-10" stroke="#354c45" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M0 215Q124 167 420 205" fill="none" stroke="#d2ad7a" stroke-width="2"/>`;
const bowl = (filled: boolean, pattern: number) =>
  `
<ellipse cx="60" cy="98" rx="38" ry="5" fill="#a07753" opacity=".19"/>
<path d="M9 48Q12 86 48 96L72 96Q108 86 111 48Z" fill="#b75534" stroke="#703d2e" stroke-width="2.5"/>
<path d="M12 58Q50 80 108 58L103 69Q63 89 17 69Z" fill="#e8935d"/>
<path d="M20 67Q60 83 100 67" stroke="#71341d" fill="none" stroke-width="3" stroke-dasharray="${["3 6", "1 4", "9 5"][pattern]}"/>
<ellipse cx="60" cy="47" rx="51" ry="16" stroke="#703d2e" stroke-width="2.5" fill="#efad6f"/>
<ellipse cx="60" cy="47" rx="44" ry="11" fill="#74402e"/>` +
  (filled
    ? `<path d="M29 43Q30 20 52 11Q72 3 86 24L93 41Q90 54 69 55L44 54Q27 53 29 43Z" fill="#536e67" stroke="#1d3e3b" stroke-width="2.5"/>
<path d="M33 38L53 14L73 17L52 28Z" fill="#94b7a7"/><path d="M52 54L78 27L89 44L78 52Z" fill="#304a48"/>`
    : stroke("M60 4v19m-8-7 8 8 8-8", "#97401b", 3));

const round = (x: number, y: number, color: string) =>
  dot(x, y, 27, color) + stroke(`M${x - 17} ${y}q0-17 17-17`, "#ffe8c2", 3);
const square = (x: number, y: number, color: string) =>
  `<rect x="${x - 24}" y="${y - 24}" width="48" height="48" fill="${color}"/>` +
  stroke(`M${x - 16} ${y}v-16h16`, "#ffe8c2", 3);

const bird = `<path d="M8 36L33 44Q35 9 63 12Q85 14 84 37L101 46L83 50Q78 83 52 85Q24 84 8 36" fill="#bc633e" stroke="#6e3e2c" stroke-width="3"/>
<path d="M27 47Q66 31 58 65Q43 80 27 47M84 37L101 46L83 50" fill="#ffc478"/>
<circle cx="69" cy="32" r="4" fill="#231d17"/>
<path d="M50 85v8M60 85v8" stroke="#633427" stroke-width="4"/>`;

const leaf = `<path d="M-20 20 Q-28 -20 23 -24 Q27 20 -20 20Z" fill="#287669" stroke="#124c44" stroke-width="3"/><path d="M-25 24L12-12m-19 18V-8m8 6h12" stroke="#dce6bb" stroke-width="3" fill="none"/>`;
const sun =
  dot(0, 0, 15, honey) +
  many(
    8,
    (i) =>
      `<g transform="rotate(${i * 45})">${stroke("M0 -21v-6", "#a04f2a", 4)}</g>`,
  );

const turtle = `<g fill="#497b61"><ellipse cx="21" cy="0" rx="8" ry="10"/><ellipse cx="-1" cy="-14" rx="11" ry="7"/><ellipse cx="-1" cy="14" rx="11" ry="7"/></g>
<ellipse rx="18" ry="16" fill="#15514a" stroke="#133f39" stroke-width="2"/>
<path d="M-10 0l6 -10h9l6 10-6 10h-9Z" stroke="#a9d6ac" stroke-width="3" fill="none"/><circle cx="23" cy="-4" r="2"/>`;
const apple = `<path d="M0-14C-30-28 -31 27 -3 21Q0 19 3 21C30 26 29-29 0-14Z" fill="#c35c3b" stroke="#893320" stroke-width="2"/>
<path d="M0-12L-3-24" stroke="#5f4925" stroke-width="4"/>
<path d="M0-18Q1 -32 18 -27Q12 -15 0 -18" fill="#317359"/>`;
const grain =
  stroke("M0 26v-37", "#784c25", 3) +
  many(3, (i) =>
    [-1, 1]
      .map(
        (dir) =>
          `<ellipse cx="8" cy="0" rx="10" ry="5" transform="translate(0 ${i * 12 - 7}) scale(${dir} 1) rotate(-40)" fill="#b56b1c" stroke="#77461d" stroke-width="1"/>`,
      )
      .join(""),
  ) +
  `<ellipse cy="-22" rx="5" ry="9" fill="#bd7a27" stroke="#77461d"/>`;

export const beginnings: Activity[] = [
  {
    title: "Her kâseye bir taş",
    prompt: "Her kâseye bir taş koy.",
    initial: [0, 0],
    render(v) {
      const mask = int(v[0], 7),
        shift = int(v[1], 2);
      const order = [0, 1, 2].map((i) => (i + shift) % 3);
      const controls = order.map((k, i) =>
        move(
          location[i] + " kâse",
          [mask ^ (1 << k), shift],
          !!(mask & (1 << k)),
        ),
      );
      const empty = order.filter((k) => !(mask & (1 << k)));
      const left = empty.length;
      const art =
        landscape +
        many(left, (i) => {
          const x = 210 + (i - (left - 1) / 2) * 51;
          return tap(
            order.indexOf(empty[i]),
            x - 24,
            39,
            48,
            48,
            put(
              x,
              68,
              '<ellipse cy="13" rx="20" ry="4" fill="#795532" opacity=".25"/><path d="M-21 6Q-16-13 1-15Q16-14 21 6L17 12H-17Z" fill="#4a6d67" stroke="#23443d" stroke-width="2.5"/><path d="M-16 5L-6-10L8-8L-3-2Z" fill="#a9c6b2"/>',
            ),
          );
        }) +
        order
          .map((k, i) =>
            tap(
              i,
              140 * i,
              88,
              140,
              137,
              (left === 1 && !(mask & (1 << k))
                ? '<ellipse cx="' +
                  (140 * i + 70) +
                  '" cy="161" rx="66" ry="24" fill="#ffdc83" stroke="#245d56" stroke-width="3"/>'
                : "") +
                put(140 * i + 4, 108, bowl(!!(mask & (1 << k)), k), 1.1),
            ),
          )
          .join("");
      const note = [
        "Bir kâseye dokun. İçine bir taş koy.",
        "Bir taş koydun. Şimdi boş kâselere bak.",
        "Bir kâse boş kaldı. Son taşı içine koy.",
        "Her kâsede bir taş var. Birine dokunup taşı geri al.",
      ][count(mask)];
      controls.push(move("Yer değiştir", [mask, (shift + 1) % 3]));
      return frame(
        art,
        note,
        controls,
        mask === 7 ? undefined : order.findIndex((k) => !(mask & (1 << k))),
        note,
        230,
      );
    },
    why: "Her kâsenin bir taşı varsa açıkta kalan kâse yoktur. Buna bire bir eşleme deriz.",
    tryIt: "Bir taş al. Kâselerin yerini değiştir. Boş kâseyi yeniden bul.",
  },
  {
    title: "Yuvarlağın yuvası",
    prompt: "Yuvarlakları bul. Her birini kendi yuvasına gönder.",
    initial: [0, 0, 0],
    render(v) {
      const mask = int(v[0], 3),
        shift = int(v[1], 1),
        attempt = int(v[2], 1);
      const colors = shift ? [clay, green, green] : [green, clay, clay];
      const art = many(3, (i) => {
        const x = 70 + i * 140,
          placed = i !== 1 && !!(mask & (i === 0 ? 1 : 2));
        return tap(
          i,
          x - 60,
          2,
          120,
          190,
          slot(x, 145, 32) +
            (i === 1
              ? square(x, attempt ? 145 : 45, colors[i])
              : round(x, placed ? 145 : 45, colors[i])) +
            (placed || i === 1
              ? ""
              : stroke(`M${x} 84v18m-7-7 7 7 7-7`, green, 3)),
        );
      });
      return frame(
        art,
        attempt
          ? "Köşeler dışarı taşıyor. Bir de yuvarlak bir parça dene."
          : mask === 3
            ? "İki yuvarlak da yerinde. Renkleri değiştir."
            : "Yuvarlak bir parça seç. Keskin bir köşesi var mı?",
        [
          move("Soldaki parça", [mask ^ 1, shift, 0], !!(mask & 1)),
          move("Ortadaki parça", [mask, shift, 1 - attempt]),
          move("Sağdaki parça", [mask ^ 2, shift, 0], !!(mask & 2)),
          move("Renk değiştir", [mask, 1 - shift, 0]),
        ],
        mask === 3 ? undefined : mask & 1 ? 2 : 0,
      );
    },
    why: "Rengi değişse de daire yine yuvarlaktır. Karenin dört köşesi var. Bu yuvaya yerleştirmek için biçimine baktık.",
    tryIt:
      "Aynı renkteki iki parçadan hangisi yuvarlak? Önce renkleri değiştir, sonra şekilleri yeniden yerleştir.",
  },
  {
    title: "Uzun sıra mı, kalabalık sıra mı?",
    prompt: "Bir sırayı yay. Sonra pulları çift çift bağla.",
    initial: [0, 0, 0],
    render(v) {
      const wide = int(v[0], 1),
        less = int(v[1], 1),
        joined = int(v[2], 1);
      const top = (i: number) => 210 + (i - 1) * (wide ? 130 : 68),
        bottom = (i: number) => 210 + (i - 1) * (wide ? 68 : 130);
      const art =
        (joined
          ? many(3 - less, (i) =>
              stroke(`M${top(i)} 42L${bottom(i)} 152`, "#84705c", 3),
            )
          : "") +
        tap(
          0,
          15,
          4,
          390,
          84,
          many(3, (i) => chip(top(i), 42, green, 24)),
        ) +
        tap(
          2,
          15,
          103,
          390,
          90,
          many(3 - less, (i) => chip(bottom(i), 152, clay, 24)) +
            (less ? slot(bottom(2), 152, 24) : ""),
        );
      return frame(
        art,
        joined
          ? less
            ? "Bir pulun eşi yok. Eksik pulu geri koy."
            : "Her pulun eşi var. Aralarındaki boşluk değişse de sayıları eşit."
          : "Hangi sıra daha uzun görünüyor? Eşleri bağlayınca ne olacak?",
        [
          move(wide ? "Sırayı topla" : "Sırayı yay", [1 - wide, less, joined]),
          move(joined ? "Bağları aç" : "Eşleri bağla", [
            wide,
            less,
            1 - joined,
          ]),
          move(less ? "Geri koy" : "Bir pul al", [wide, 1 - less, joined]),
        ],
        !wide ? 0 : !joined ? 1 : !less ? 2 : undefined,
      );
    },
    why: "Pulları yaymak aradaki boşlukları büyütür. Bir pul eklemediğimiz ya da almadığımız sürece toplam değişmez.",
    tryIt:
      "Eşleri bağladıktan sonra alttan bir pul kaldır. Araları daraltsan bile neyin eksik kaldığını göster.",
  },
  {
    title: "Daldaki kuşları say",
    prompt: "Her kuşa bir kez dokun. Bir kuş, bir iz.",
    initial: [0, 0],
    render(v) {
      const mask = int(v[0], 7),
        again = int(v[1], 1),
        n = count(mask);
      const art =
        stroke("M12 108Q196 120 409 106", "#845437", 9) +
        many(3, (i) => {
          const x = 70 + 140 * i,
            seen = !!(mask & (1 << i));
          return tap(
            i,
            x - 60,
            3,
            120,
            192,
            put(x - 53, 16, bird) + (seen ? chip(x, 161) : slot(x, 161, 19)),
          );
        });
      const note = again
        ? "Bu kuşun zaten bir izi var. İkinci iz koymadık."
        : [
            "Bir kuşa dokun. Altına bir iz koy.",
            "Bir kuş. İz bırakmayan ötekilere bak.",
            "İki kuş. Bir kuş daha bekliyor.",
            "Üç kuş, üç iz. Hepsini bir kez saydın.",
          ][n];
      return frame(
        art,
        note,
        location.map((where, i) =>
          move(
            where + " kuş",
            [mask | (1 << i), Number(!!(mask & (1 << i)))],
            !!(mask & (1 << i)),
          ),
        ),
        n === 3 ? undefined : [0, 1, 2].find((i) => !(mask & (1 << i))),
        note,
      );
    },
    why: "Saydığın kuşun altına bir pul koydun. Son söylediğin sayı, dokunduğun kuşların hepsinin sayısıdır.",
    tryIt:
      "Başa dön. Bu kez ortadaki kuştan başla. Ona iki kere dokun. Altında kaç iz kaldı?",
  },
  {
    title: "Bir geldi, bir gitti",
    prompt: "Bir pul ekle. Sonra o pulu geri al.",
    initial: [2, 2, 0],
    render(v) {
      const n = int(v[0], 5, 2),
        before = int(v[1], 5, 2),
        last = int(v[2], 2);
      const row = (num: number, y: number, col: string) =>
        many(5, (i) =>
          i < num ? chip(62 + 74 * i, y, col, 21) : slot(62 + 74 * i, y, 21),
        );
      const art =
        slab(16, 11, 388, 67) +
        row(before, 44, "#857868") +
        stroke("M210 87v23m-8-7 8 7 8-7") +
        slab(16, 121, 388, 67) +
        row(n, 154, green) +
        many(5, (i) =>
          tap(i < n && n < 5 ? 1 : 0, 26 + 74 * i, 121, 72, 67, ""),
        );
      const controls: Move[] = [];
      if (n < 5) controls.push(move("Bir ekle", [n + 1, n, 1]));
      if (n > 0) controls.push(move("Bir al", [n - 1, n, 2]));
      return frame(
        art,
        n === before
          ? "Üstte önceki, altta şimdiki sıra var. Bir pul ekle."
          : n > before
            ? "Altta bir fazla var. Birini alırsan ne olur?"
            : "Alttan bir pul gitti. Üstteki sıra nasıl değiştiğini gösteriyor.",
        controls,
        last === 0 && n < 5
          ? 0
          : last === 1 && n
            ? controls.length - 1
            : undefined,
      );
    },
    why: "Ekleme miktarı artırır, geri alma azaltır. Eşit sayıda ekleyip geri aldığında başlangıçtaki miktarı yeniden bulursun.",
    tryIt:
      "Önce iki kez ekle. Sonra bir pul al. Başlangıçtaki iki pula göre farkı göster.",
  },
  {
    title: "Boş da bir bilgi",
    prompt: "Bütün pulları kaldır. Boş kaldığını bir çemberle göster.",
    initial: [3, 0],
    render(v) {
      const n = int(v[0], 3),
        mark = n === 0 && int(v[1], 1);
      const art =
        slab(10, 36, 229, 126) +
        tap(
          0,
          10,
          36,
          229,
          126,
          many(n, (i) => chip(124 + (i - (n - 1) / 2) * 68, 98, green, 25)),
        ) +
        stroke("M250 98h37l-9-9m9 9-9 9", "#936646", 4) +
        slab(300, 36, 109, 126, sand) +
        (mark
          ? stroke("M355 65a23 32 0 1 1-1 0", "#6b4533", 6)
          : marks(352 - 10 * (n - 1), 98, n));
      const controls = n
        ? [move("Birini al", [n - 1, 0]), move("Hepsini al", [0, 0])]
        : [
            move(mark ? "İşareti sil" : "Çember çiz", [0, mark ? 0 : 1]),
            move("Bir pul koy", [1, 0]),
          ];
      return frame(
        art,
        n
          ? "Her çizgi bir pul. Bir pulu kaldır, çizgisine bak."
          : mark
            ? "Çember, burada hiç pul kalmadığını söylüyor. Buna sıfır diyoruz."
            : "Kutu boş. Bunu da kaydetmek için bir çember çiz.",
        controls,
        mark ? undefined : 0,
      );
    },
    why: "Üzerinde işaret olmayan bir kâğıda hiç bakılmamış olabilir. Çemberi görünce baktığımızı ve kutuda pul olmadığını anlarız.",
    tryIt:
      "İşareti koyup sil. Kutudaki miktar değişti mi? Bir pul eklediğinde kayda ne olduğunu göster.",
  },
  {
    title: "Örüntünün devamı",
    prompt: "Büyük, küçük, büyük, küçük… Aynı sırayı sürdür.",
    initial: [0, 0, 0],
    render(v) {
      const a = int(v[0], 2),
        b = a ? int(v[1], 2) : 0,
        shape = int(v[2], 1);
      const draw = (x: number, y: number, type: number, size = 1) =>
        type === 0
          ? slot(x, y, 20)
          : put(
              x,
              y,
              shape ? square(0, 0, clay) : round(0, 0, green),
              (type === 1 ? 1 : 0.53) * size,
            );
      const art =
        slab(4, 12, 412, 80) +
        [1, 2, 1, 2, a, b].map((t, i) => draw(42 + i * 67, 52, t)).join("") +
        tap(
          0,
          95,
          104,
          104,
          90,
          slab(95, 107, 104, 83) + draw(147, 149, 1, 1.16),
        ) +
        tap(
          1,
          221,
          104,
          104,
          90,
          slab(221, 107, 104, 83) + draw(273, 149, 2, 1.16),
        );
      const add = (x: number) => (!a || b ? [x, 0, shape] : [a, x, shape]);
      const controls = [
        move("Büyük", add(1)),
        move("Küçük", add(2)),
        move(shape ? "Daireler" : "Kareler", [a, b, 1 - shape]),
      ];
      const ok = a === 1 && b === 2;
      return frame(
        art,
        !a
          ? "Boş yere ne gelsin? Aşağıdan birini seç."
          : !b
            ? "Bir boş yer daha var. Sırayı nasıl sürdürebilirsin?"
            : ok
              ? "Büyük, küçük. Biçimi değiştirince de aynı sıra sürüyor."
              : "Son ikiliyi baştaki ikiliyle karşılaştır. Alttan seçerek son ikiliyi yeniden başlat.",
        controls,
        ok ? undefined : !a || b ? 0 : a === 1 ? 1 : undefined,
      );
    },
    why: "Dönüp duran bölüm büyük ve küçük parçadan oluşan bir çifttir. Aynı çifti art arda koyarak sırayı uzatabiliriz.",
    tryIt:
      "Daireleri kare yap. Son ikiliyi baştan kurmak için büyük ya da küçük parçaya dokun. Kendi sıranı seslerle de yap.",
  },
  {
    title: "Kaplumbağanın iki kartı",
    prompt: "Bir adım at, sonra dön. Kartları değiştirip yeniden yürü.",
    initial: [0, 0],
    render(v) {
      const turnFirst = int(v[0], 1),
        step = int(v[1], 2);
      const moved = step >= (turnFirst ? 2 : 1),
        turned = step >= (turnFirst ? 1 : 2);
      const x = 106 + Number(moved && !turnFirst) * 62,
        y = 99 - Number(moved && turnFirst) * 62;
      const arrow = stroke("M-22 0h44m-14-14 14 14-14 14", green, 6),
        rotation = stroke(
          "M17 21V0Q17 -16 1 -16H-20l11-10m-11 10 11 11",
          clay,
          6,
        );
      const art =
        many(9, (i) =>
          slab(
            15 + (i % 3) * 62,
            8 + Math.floor(i / 3) * 62,
            58,
            58,
            i === 4 ? "#ebc98b" : "#fff8e9",
          ),
        ) +
        (moved ? stroke(`M106 99L${x} ${y}`, "#9c5129", 5) : "") +
        tap(
          0,
          12,
          5,
          188,
          188,
          put(x, y, `<g transform="rotate(${turned ? -90 : 0})">${turtle}</g>`),
        ) +
        tap(
          1,
          224,
          25,
          190,
          150,
          many(
            2,
            (i) =>
              slab(
                227 + i * 98,
                35,
                87,
                98,
                i === step ? "#f2cf99" : "#fff8e9",
              ) + put(270 + i * 98, 85, turnFirst === i ? arrow : rotation),
          ) +
            stroke(
              "M270 156h98l-10-9m10 9-10 9M270 156l10-9m-10 9 10 9",
              "#765031",
              3,
            ),
        );
      const controls = [
        move(step === 2 ? "Yeniden başlat" : "Kartı uygula", [
          turnFirst,
          (step + 1) % 3,
        ]),
        move("Yer değiştir", [1 - turnFirst, 0]),
      ];
      return frame(
        art,
        !step
          ? turnFirst
            ? "Önce dön, sonra yürü. Kaplumbağaya dokun."
            : "Önce yürü, sonra dön. Kaplumbağaya dokun."
          : step === 1
            ? turnFirst
              ? "Başını çevirdi. Şimdi önündeki kareye geçsin."
              : "Bir kare ilerledi. Şimdi başını çevirsin."
            : turnFirst
              ? "Üstteki kareye ulaştı. Kartlara dokunup sırayı değiştir."
              : "Yandaki kareye ulaştı. Kartlara dokunup sırayı değiştir.",
        controls,
        step < 2 ? 0 : !turnFirst ? 1 : undefined,
      );
    },
    why: "Yürü kartı, kaplumbağayı baktığı yöne doğru bir kare ilerletir. Dön kartı onu olduğu yerde sola çevirir. Bu yüzden aynı kartların sırası varış noktasını değiştirir.",
    tryIt:
      "İki kartı uygula. Parmağını vardığın kareye koy. Kartları değiştir ve aynı kareye varıp varmadığını gözle.",
  },
  {
    title: "İki pul, bir demet",
    prompt: "Komşu iki pulu bir bağla sar. Sonra bağı aç.",
    initial: [0],
    render(v) {
      const mask = int(v[0], 3);
      const art =
        many(2, (i) => {
          const bound = !!(mask & (1 << i)),
            x = 84 + 165 * i;
          return tap(
            i,
            x - 79,
            22,
            158,
            154,
            (bound ? slab(x - 67, 50, 134, 97, "#e4c89e") : "") +
              chip(x - (bound ? 28 : 36), 98, green, 24) +
              chip(x + (bound ? 28 : 36), 98, green, 24) +
              (bound
                ? stroke(`M${x} 51v96m-8-48h16`, "#a34d2a", 8) +
                  stroke(
                    `M${x} 90q-20-32-20-9T${x} 90q20-32 20-9T${x} 90`,
                    "#a34d2a",
                    4,
                  )
                : stroke(`M${x - 50} 147v10h100v-10`, "#a34d2a", 4)),
          );
        }) + chip(375, 98, clay, 24);
      const note = [
        "Beş pul. Yan yana duran bir çifte dokun.",
        "Bir demet, üç açık pul. Toplam yine beş.",
        "İki demet, bir açık pul. İstersen bir bağı aç.",
      ][count(mask)];
      return frame(
        art,
        note,
        [
          move("İlk çift", [mask ^ 1], !!(mask & 1)),
          move("İkinci çift", [mask ^ 2], !!(mask & 2)),
        ],
        mask === 3 ? undefined : mask & 1 ? 1 : 0,
      );
    },
    why: "Demeti bir paket diye okuyabiliriz. Paketin içinde iki pul var. Bir paket ile bir pulu karıştırırsak toplamı eksik buluruz.",
    tryIt:
      "Bağları açmadan kaç pul olduğunu söyle. Şimdi ikisini de açıp tek tek eşleştir. Sonda niye tek bir pul kaldı?",
  },
  {
    title: "Çizgilere bakıp hatırla",
    prompt: "Her pul için bir çizgi çiz. Üstünü ört ve çizgilerden geri kur.",
    initial: [3, 0, 0, 0],
    render(v) {
      const n = int(v[0], 4, 3) || 1,
        r = int(v[1], 4),
        phase = int(v[2], 2),
        copy = int(v[3], 4);
      const platter = (num: number, x: number, y: number) =>
        slab(x, y, 194, 78) +
        many(num, (i) =>
          chip(x + 97 + (i - (num - 1) / 2) * 44, y + 38, green, 17),
        );
      const art =
        tap(
          phase === 2 ? 1 : 2,
          6,
          7,
          196,
          81,
          phase === 1
            ? slab(6, 8, 194, 78, "#b37050") +
                stroke(
                  "M18 30l24 24 24-24 24 24 24-24 24 24 24-24 24 24",
                  "#ffd295",
                  4,
                )
            : platter(n, 6, 8),
        ) +
        tap(
          0,
          218,
          7,
          196,
          81,
          slab(220, 8, 194, 78, sand) + marks(314 - 10 * (r - 1), 47, r),
        ) +
        (phase ? tap(0, 106, 107, 200, 87, platter(copy, 113, 111)) : "") +
        (phase === 0
          ? stroke("M76 127h269m-14-12 14 12-14 12", "#6b5643", 4)
          : "");
      if (phase === 0) {
        const controls = [
          move("Çizgi çiz", [n, Math.min(4, r + 1), 0, 0]),
          move("Çizgi sil", [n, Math.max(0, r - 1), 0, 0]),
          move("Üstünü ört", [n, r, 1, 0]),
          move("Miktarı değiştir", [(n % 4) + 1, 0, 0, 0]),
        ];
        return frame(
          art,
          r === n
            ? "Her pula bir çizgi düştü. Şimdi üstünü ört."
            : r < n
              ? "Bir pula bak, yanına bir çizgi koy."
              : "Açıkta bir çizgi var mı? Silmeyi dene.",
          controls,
          r === n ? 2 : r < n ? 0 : 1,
        );
      }
      if (phase === 1)
        return frame(
          art,
          copy === r
            ? "İzlerle eşleştirdin. Kapağı açıp iki sıraya bak."
            : "Üsttekiler gizlendi. Her çizgi için alta bir pul koy.",
          [
            move("Pul koy", [n, r, 1, Math.min(4, copy + 1)]),
            move("Pul al", [n, r, 1, Math.max(0, copy - 1)]),
            move("Kapağı aç", [n, r, 2, copy]),
          ],
          copy === r ? 2 : copy < r ? 0 : 1,
        );
      return frame(
        art,
        n !== r
          ? "İlk sırayla çizgileri karşılaştır. Her pula bir iz düşüyor mu?"
          : n === copy
            ? "İki sıra eşit. Çizgiler miktarı hatırlattı."
            : "Çizgileri sayıp alttaki sırayı yeniden kur.",
        [move("Yeniden çiz", [n, 0, 0, 0]), move("Tekrar ört", [n, r, 1, 0])],
      );
    },
    why: "Çizgiler, üstü kapalıyken bile ilk sıranın büyüklüğünü saklar. Bu işaretleri kullanarak aynı miktarda yeni pul dizebiliriz.",
    tryIt:
      "Miktarı değiştir. Bilerek bir çizgi eksik bırak. Üstünü örtüp yalnızca çizgilere bakarak pulları yerleştir. Sonra kapağı aç.",
  },
  {
    title: "Neyden ne kadar?",
    prompt: "Elmayı ve başağı damgala. Sonra kayıtlara bak.",
    initial: [2, 2, 0, 0],
    render(v) {
      const a = int(v[0], 3) || 1,
        b = int(v[1], 3) || 1,
        stamped = int(v[2], 1),
        reverse = int(v[3], 1);
      const art = many(2, (i) => {
        const y = 9 + i * 96,
          kind = i ^ reverse,
          n = kind ? b : a,
          shape = kind ? grain : apple;
        return (
          tap(
            kind,
            7,
            y,
            222,
            84,
            slab(7, y, 216, 84) +
              many(n, (j) => put(115 + (j - (n - 1) / 2) * 64, y + 45, shape)),
          ) +
          tap(
            2,
            241,
            y,
            171,
            84,
            slab(242, y, 170, 84, sand) +
              (stamped
                ? put(278, y + 45, shape, 0.84)
                : slot(279, y + 42, 23)) +
              marks(350 - 10 * (n - 1), y + 42, n),
          )
        );
      });
      return frame(
        art,
        !stamped
          ? "Çizgiler miktarı söylüyor. Hangi ürün olduğunu da çiz."
          : a === b
            ? "İzler aynı sayıda. Resimlere bakıp ürünleri ayırabilirsin."
            : "Miktar değişince izler değişti. Ürünün işareti aynı kaldı.",
        [
          move("Elmayı değiştir", [(a % 3) + 1, b, stamped, reverse]),
          move("Başağı değiştir", [a, (b % 3) + 1, stamped, reverse]),
          move(stamped ? "Damgayı sil" : "Damga bas", [
            a,
            b,
            1 - stamped,
            reverse,
          ]),
          move("Yer değiştir", [a, b, stamped, 1 - reverse]),
        ],
        !stamped ? 2 : !reverse ? 3 : a === b ? 0 : undefined,
      );
    },
    why: "İki elma ve iki başağı aynı sayıda çizgiyle kaydedersin. Ürünü de belirtmek için çizgilerin yanına küçük bir resim koyarsın.",
    tryIt:
      "İki ürünün miktarını eşitle. Ürünlerin yerini değiştir. Arkadaşın yalnız kayıtların olduğu yanı görürse hangi satırda elma var anlayabilir mi?",
  },
  {
    title: "Aynı haber iki kez",
    prompt: "Güneş iki, yaprak üç pul getirir. Aynı haberi iki kez göster.",
    initial: [0, 0, 0],
    render(v) {
      const a = int(v[0], 3),
        b = int(v[1], 3),
        last = int(v[2], 2),
        raw = 2 * a + 3 * b,
        unique = (a ? 2 : 0) + (b ? 3 : 0);
      const art =
        [sun, leaf]
          .map((shape, i) => {
            const x = 10 + i * 205,
              r = i ? b : a;
            return tap(
              i,
              x,
              6,
              195,
              91,
              slab(x, 6, 195, 91, r ? "#d3e5d5" : "#fffaeb") +
                put(x + 36, 50, shape, 0.9) +
                many(2 + i, (j) =>
                  chip(x + 97 + 36 * j, 49, i ? green : clay, 14),
                ) +
                many(r, (j) => dot(x + 77 + j * 19, 81, 4, "#5f452a")),
            );
          })
          .join("") +
        slab(38, 114, 344, 77) +
        many(unique, (j) =>
          chip(
            210 + (j - (unique - 1) / 2) * 58,
            151,
            a && j < 2 ? clay : green,
            22,
          ),
        );
      const note =
        (last === 1 ? a : last === 2 ? b : 0) === 3
          ? `Bu kartın üç beneği doldu. Kutuda ${unique} pul var. Yeniden denemek için kutuyu boşalt.`
          : (last === 1 ? a : last === 2 ? b : 0) > 1
            ? `Aynı haber geri geldi. Hepsini saysaydık ${raw} olurdu. Kutuda hâlâ ${unique} pul var.`
            : !last
              ? "Bir karta dokun. Altına getirdiği pulları koyacağız."
              : unique < raw
                ? `Haberlerin toplamı ${raw} pul. Aynı kartı bir kez sayınca kutuda ${unique} pul var.`
                : `Kutuda ${unique} pul var. Kartın altındaki benek, haberi gördüğünü söylüyor.`;
      return frame(
        art,
        note,
        [
          move("Güneş kartı", [Math.min(3, a + 1), b, 1]),
          move("Yaprak kartı", [a, Math.min(3, b + 1), 2]),
          move("Kutuyu boşalt", [0, 0, 0]),
        ],
        a < 2 ? 0 : !b ? 1 : undefined,
      );
    },
    why: "Her kart bir teslimatın kimliği. Aynı kartı yeniden görünce kutuya ikinci kez pul koymuyoruz. Başka bir teslimata yeni bir işaret gerekiyor.",
    tryIt:
      "Önce güneşe iki kez, sonra yaprağa bir kez dokun. Her haberi saysan yedi, her teslimatı bir kez saysan beş pul çıkar.",
  },
];

// The drawing and prompt are enough to start. Longer explanations are for
// shared reading, or for learners coming back to a scene at a later age.
export const firstTexts = [
  {
    problem:
      "Saymayı henüz bilmiyorsun. Üç kâse önünde duruyor. Her kâseye bir taş koyarsan birini atladığını nasıl fark edersin?",
    intro:
      "Dağların önündeki kâselere bak. Birine dokun. Dolu kâsedeki taşa dokunursan taş geri gelir. Kalanları istediğin sırayla dene.",
    walk: "Bir kâseyi doldur. Parmağınla ötekilerden birini seç. Her kâsede bir taş görene dek sürdür. Bir taşı geri al ve kâselerin yerini değiştir. Boşluk şimdi nerede? Kâsenin desenini takip edebilirsin.",
    depth:
      "Bir kâseyi yalnız bir taşla eşleştirdik. Bu küçük oyunda miktarı anlamak için sayıların adlarını söylemek gerekmiyor. Gerçek nesnelerle deneyeceksen bir büyüğünle birlikte yutulamayacak kadar büyük, yumuşak keçe parçaları kullan. Bu bir hayal oyunu. Eski insanların saymayı tam olarak nasıl öğrendiğini bilmiyoruz.",
    bridge:
      "Kâseye bir taş sığıyor. Peki her parçanın girebileceği yuva aynı biçimde mi?",
  },
  {
    problem:
      "Önünde iki yuvarlak parça ve bir kare var. Birbirlerine benzeyen parçaları bulmak için hangi özelliklerine bakarsın?",
    intro:
      "Parmağını yuvarlak bir parçanın kıyısında gezdir. Keskin bir köşeye geldin mi? Şimdi karenin çevresinde aynı yolculuğu yap. Bir köşeden geçince parmağının yönünü nasıl değiştirdiğine dikkat et.",
    walk: "Yuvarlak parçayı seç. Çizgili yuvaya doğru iner. Kareye dokunduğunda köşelerinin yuvanın dışında kalışını gör. İkinci yuvarlağı da yerine koy. Şimdi renkleri değiştir. Yuvaları baştan seçmen gerekti mi?",
    depth:
      "Bir şeye göre benzer olan iki nesne, başka bir özelliğe göre farklı olabilir. Bir kare ve bir daire aynı renkte olabilir. Burada yuvanın biçimi önemli. İleride bir bilgisayara hangi nesneleri birlikte tutacağını anlatırken hangi özelliğe bakması gerektiğini sen seçeceksin.",
    bridge:
      "Aynı biçimdeki pulları topladık. Onları iki sıraya yayarsak hangi sırada daha çok pul olduğunu nasıl anlayabiliriz?",
  },
  {
    problem:
      "İki sıra pul yerde duruyor. Biri daha çok yer kaplıyor. Acaba o sırada daha çok pul mu var?",
    intro:
      "Her yeşil pulun yanına bir kiremit renkli pul getirdiğini düşün. Bütün pullara birer eş bulabilirsen iki sırada da aynı miktarda pul var demektir.",
    walk: "Eşleri bağla. Her çizgiyi bir ucundan diğerine doğru izle. Sonra sırayı yay. Çizgiler eğilse de iki ucunda yine birer pul duruyor. Alttaki sıradan bir pul al. Şimdi hangi pulun eşini bulamıyorsun? Alttan aldığın pulu geri koy.",
    depth:
      "Bir sıranın uzunluğunda hem pulların büyüklüğü hem de aralarındaki uzaklık etkili. Biz burada yalnız boşlukları değiştirdik. İki sıranın eşit olup olmadığını sınamak için bir pulun iki farklı eşi olmayacak biçimde çiftler kurduk. Eşsiz bir pul kalırsa onun bulunduğu sıra daha kalabalık.",
    bridge:
      "Yanımızda karşılaştıracak ikinci bir sıra yoksa daha önce gördüğümüz nesneleri nasıl ayırt ederiz?",
  },
  {
    problem:
      "Üç kuş aynı dala kondu. Başını çevirip baktığında hangilerini daha önce saydığını hatırlayabilir misin?",
    intro:
      "Bir kuş seç. Altındaki boş yere bir pul gelir. Bu pul o kuşu gördüğümüzü hatırlatır. Başka kuş seçmeden önce aynı kuşa bir daha dokun.",
    walk: "İlk kuşu seçince bir de. Başka bir kuş seçince iki de. Daldaki son kuşu seçince üç de. Birlikte bütün pulları işaret et. Üç dediğinde yalnız son kuşu mu, yoksa daldaki bütün kuşları mı anlatıyorsun?",
    depth:
      "Her yeni kuşa bir iz ayırıyoruz. Tekrar gelen dokunuş mevcut izi koruyor. Bu yöntem iki sorunu birlikte çözer. Gözden kaçırdığımız kuşun yeri boş kalır. Daha önce gördüğümüz kuşu yeniden saysak bile ikinci bir pul eklenmez. Daha sonra bir haritadaki yerleri dolaşırken de aynı işaretleme fikriyle karşılaşacağız.",
    bridge:
      "Dala yeni bir kuş gelirse ne olur? Bir kuş uçup giderse kimin izini geri almalıyız?",
  },
  {
    problem:
      "Sepete bir pul koydun. Arkadaşın o sırada arkasını dönmüştü. Ona neyin değiştiğini nasıl gösterebilirsin?",
    intro:
      "İki görüntüye bak. Üstte son hareketten hemen önceki pullar var. Altta şimdi elinde olanlar var. Dokunmadığın sürece ikisi de aynı yerde kalır.",
    walk: "İki pulla başla. Bir pul ekle. Alttaki yeni pulun üstünde boş bir yuva bul. Sonra bir pul al. Bu kez üstteki pullardan hangisinin altı boş? En baştaki miktara geri geldin. İki kez ekleyip yalnız bir kez geri aldığında aynı şey olur mu?",
    depth:
      "Bu oyunda bir eklemenin etkisini bir çıkarma kaldırır. Önceki görüntü her yeni harekette yenilenir. Başlangıçla aradaki bütün farkları görmek istiyorsak sırayla ne yaptığımızı da saklamalıyız. Boş sıradan pul alamıyoruz. Çünkü burada yalnız elimizde duran gerçek nesneleri sayıyoruz.",
    bridge:
      "Son pulu da kaldırınca gösterecek hiçbir şey kalmıyor. Boşluğu nasıl haber verebiliriz?",
  },
  {
    problem:
      "Kâğıtta hiç çizgi yok. Biri kutuya bakıp boş olduğunu görmüş olabilir. Belki kutuya daha hiç bakmadı. Bu iki durumu nasıl ayırırız?",
    intro:
      "Kutudaki her pulun yanında bir çizgi var. Parmağını bir çizgiye götür, o çizginin anlattığı pulu bul. Sonra sonuncu kalana dek birer pul al.",
    walk: "Son pulu çıkar. Artık kutu da kayıt yeri de boş. Çember çiz. Başkasına kutuda hiç pul kalmadığını bu işaretle anlat. Sonra işareti sil. Kutuda bir pul belirdi mi? Bir pul ekle ve çemberin yerini neyin aldığını gör.",
    depth:
      "Çember bu oyunda yokluğu belirtmek için birlikte seçtiğimiz bir işaret. Günümüzde hiç nesne bulunmayan bir grubun sayısını sıfır diye okuruz. İnsanlar tarih boyunca boş bir konumu farklı biçimlerde gösterdi. Eski insanların bizim oyunla aynı işareti kullandığını varsaymıyoruz. Sayı olarak sıfırın öyküsüne daha sonra döneceğiz.",
    bridge:
      "Bir işaret bize bir şey söyleyebiliyor. Birkaç işareti sıraya dizersek bir sonraki işareti de tahmin edebilir miyiz?",
  },
  {
    problem:
      "Bir büyük, bir küçük, bir büyük, bir küçük. İki boş yer kaldı. Bu dizide geri gelen ikiliyi bulabilir misin?",
    intro:
      "Her büyük parçayı gösterirken kollarını iki yana aç. Küçüğü gösterirken ellerini yaklaştır. Hareketlerini bir kez daha aynı sırayla yap. Ellerinin nasıl açılıp kapandığını izle.",
    walk: "Alttaki iki parçadan birine dokununca ilk boş yer dolar. İkinci parça için yeniden seçim yap. Son ikiliyle en baştaki ikiliyi yan yana düşün. Alttan yeniden seçersen son iki yeri baştan yapabilirsin. Daireleri kareye dönüştürerek aynı hareketi dene.",
    depth:
      "Örüntü, bir kurala göre dizilmiş parçalardır. Burada seçtiğimiz kural bir büyük, sonra bir küçük koyup bu çifti yinelemek. Bir ikilinin nerede bittiğini biliyorsan aynı ikiliyi yeniden kurabilirsin. Bilgisayara da iki adım verip bu adımları art arda tekrarlamasını söyleyeceğiz.",
    bridge:
      "Hareketler aynı kalsa bile ilk yaptığımızla ikinci yaptığımızı değiştirsek sonuç hep aynı olur mu?",
  },
  {
    problem:
      "Kaplumbağa bir adım atabiliyor ve olduğu yerde dönebiliyor. İki hareketi de yapacak. Önce hangisini yaparsa nereye ulaşır?",
    intro:
      "Başladığı kareyi bul. Başını nereye çevirdiğini göster. Düz ok, baktığın yere doğru bir kare yürü demek. Kıvrılan ok, yerinden ayrılmadan sola doğru çeyrek tur dön demek.",
    walk: "Kaplumbağaya dokun. İlk kartı uygular. Bir daha dokun ve son kareye bak. Şimdi kartlara dokunarak yerlerini değiştir. Kaplumbağa ortaya dönüyor. Aynı iki hareketi bu yeni sırayla uygula. İki yürüyüşün sonunda başı aynı yöne baksa da durduğu kareler farklı.",
    depth:
      "Baktığı yön ile durduğu kare kaplumbağanın durumunu anlatır. Dönmek kareyi korur, yönü değiştirir. Yürümek yönü korur, kareyi değiştirir. Bir sonraki komutun etkisi bu yüzden önceki harekete bağlı olabilir. Bir programda da tek tek adımlar kadar adımları hangi sıraya koyduğuna dikkat etmen gerekir.",
    bridge:
      "Kartları her seferinde tek tek taşımak yerine bir çift olarak saklayabilir miyiz?",
  },
  {
    problem:
      "Beş pulu tek tek taşımak uzun sürüyor. İkişer pulu birlikte sararsan hepsini kaç parça halinde götürürsün?",
    intro:
      "Pulların altında iki kısa çizgi var. Her biri bir çifti gösteriyor. Bir çifte dokununca etrafına bağ gelir. Bağın içindeki pulları hâlâ görebilirsin.",
    walk: "İlk çifti bağla. Bir demet ve üç ayrı pul oldu. Öteki çifti de bağla. İki demet ve tek bir pul kaldı. Önce paketleri ve tek pulu eline alacağını düşün. Sonra paketlere dokunup içindekileri yeniden aç. Hepsini tek tek göster.",
    depth:
      "Ne saydığımızı söylemek önemli. Üç parça taşıyoruz, ama bu üç parçanın içinde toplam beş pul var. İki pul bir demet oluşturuyor. Beş pulun içinden iki demet yapıp bir pul artırdık. İleride bir grubu tek işaretle göstermeyi öğreneceğiz. Böylece çok sayıda şeyi daha az işaretle yazabileceğiz.",
    bridge:
      "Demetler yanımızda olmadığında içlerinde kaç pul bulunduğunu nasıl saklarız?",
  },
  {
    problem:
      "Arkadaşın bir tepsinin üstünü örtecek. Sen aynı sayıda pulu başka bir tepsiye koyacaksın. Üstünü örtmeden önce ne yapabilirsin?",
    intro:
      "Pullara tek tek bak. Her pul için sağdaki kayıt yerine dokunarak bir çizgi çiz. Fazla çizgi olursa son çizgiyi silebilirsin.",
    walk: "Bir çizgiyle bir pulu eşleştir. İlk tepsinin üstünü ört. Çizgiler hâlâ görünüyor. Şimdi her çizgi için alttaki tepsiye bir pul koy. Kapağı açıp iki sırayı karşılaştır. İki sıranın farklı olduğunu gördüğünde çizgileri say. İlk tepsi ile kayıt mı farklı, yoksa yeni tepsi ile kayıt mı?",
    depth:
      "Bu çizgi dizisine çetele denir. Bir şeyi gördüğümüzde bir işaret koyup daha sonra o işaretlerden miktarı yeniden kurabiliriz. Elimizdeki çizgilerin sayısı bize miktarı söyler. Pulların renkleri ve tepsideki yerlerinin bilgisi ise çizgilerde saklı değil.",
    bridge:
      "Çeteledeki iki çizgi iki elma mı, iki başak mı anlatıyor? Bunu nasıl kaydederiz?",
  },
  {
    problem:
      "Birinde elmalar, diğerinde başaklar var. İki kaydın da üzerinde aynı sayıda çizgi görüyorsun. Kayıtları tek başına gören biri hangisinin ne olduğunu nasıl anlayacak?",
    intro:
      "Her satırda önce ürünleri, sonra karşılarındaki işaretleri görüyorsun. İki satıra aynı anda bak. Bir elmayla bir başağın biçimi farklı olsa da ikisini saymak için aynı çizgiyi kullanıyoruz.",
    walk: "Damga bas. Çizgilerin yanına bir meyve ya da bir başak resmi eklenir. Satırların yerini değiştirince resim de ürünle birlikte yer değiştirir. Elmalara dokun ve miktarı değiştir. Elma damgasına ne oldu? Çizgilerden hangisi değişti? Damgayı sil ve bir daha karşılaştır.",
    depth:
      "Bir kayıt birden çok soruya cevap verebilir. Damga neyi saydığımızı, çizgiler ise ondan ne kadar bulunduğunu gösteriyor. İleride bir tablonun farklı sütunlarını aynı nedenle kullanacağız. Bu çağdaş oyunu, daha sonra inceleyeceğimiz gerçek kil tabletlerle karşılaştırabilirsin.",
    bridge:
      "Bir haberci aynı ürünün kaydını iki kez getirirse ikinci haberin yeni olup olmadığını nasıl biliriz?",
  },
  {
    problem:
      "Güneş damgalı kart iki pulun geldiğini söylüyor. Aynı kart yeniden gösterildi. Gerçekten iki pul daha mı geldi?",
    intro:
      "Bu oyunda her teslimata kendine ait bir kart veriyoruz. Aynı kart ikinci kez gösterilebilir. Yeni bir teslimat gelirse onun kartı farklı olacak.",
    walk: "Güneşe dokun. Kutuda iki pul var. Bir daha güneşe dokun. Kartın altına ikinci bir benek geldi ama kutuda yine iki pul var. Şimdi yaprağa dokun. Yeni bir kart geldiği için üç pul daha koyduk. Yalnız kutudaki pulları say. Sonra bütün haberlerdeki miktarları toplayıp karşılaştır.",
    depth:
      "En başta her kâseye yalnız bir taş koymuştun. Burada da her teslimat için miktarı yalnız bir kez ekledin. Kartın işareti o teslimatın kimliği oldu. Gerçek bir depoda birbirinden farklı iki teslimat aynı miktarda ürün getirebilir. İki kaydın aynı haberi anlattığını anlamak için tek başına miktara güvenemeyiz.",
    bridge:
      "Bir işareti herkesin sonra da görebileceği bir yüzeye bıraksak kaydı bizden çok sonra yaşayan biri okuyabilir mi?",
  },
];
