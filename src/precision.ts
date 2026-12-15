import { move, picture, type Activity, type Frame, type Move } from "./play";

// Numeric values are saved, not markup or executable expressions. Treat a
// restored array as untrusted, even when it passed the storage format checks.
const integer = (n: number, max: number, min = 0) =>
  Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : min;
const ink = "#262e37",
  sea = "#145c54",
  blue = "#315e93",
  brick = "#993e1e",
  apricot = "#ffac6c",
  cream = "#fff8e9",
  tan = "#d8c6a9",
  mint = "#c9e0d6";
function text(
  x: number,
  y: number,
  s: string | number,
  color = ink,
  size = 17,
  weight = 600,
  align = "middle",
) {
  return `<text x="${x}" y="${y}" text-anchor="${align}" font-size="${size}" font-weight="${weight}" fill="${color}">${s}</text>`;
}
const box = (x: number, y: number, w: number, h: number, fill = cream, r = 6) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}"/>`;
const line = (
  x: number,
  y: number,
  X: number,
  Y: number,
  c = ink,
  w = 2,
  dash = "",
) =>
  `<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dash || "none"}"/>`;
const dot = (x: number, y: number, r: number, fill: string, stroke = "none") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const tap = (i: number, body: string) =>
  `<g data-move="${i}" style="cursor:pointer">${body}</g>`;
const tr = (n: number, places = 1) => n.toFixed(places).replace(".", ",");
const seq = (n: number, f: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => f(i)).join("");
const pads = (n: number, f: (i: number) => [string, string], w = 408) =>
  seq(n, (i) => {
    const [a, b] = f(i),
      s = w / n,
      x = i * s + 6;
    return (
      box(x, 17, s - 8, 62, cream) +
      text(x + s / 2 - 4, 39, a, ink, 16) +
      text(x + s / 2 - 4, 67, b, sea, 22, 700)
    );
  });
const thresholds: Activity = {
  title: "Gerilim hangi biti anlatır?",
  prompt: "0,5 V ile başla. Gerilimi değiştir, ardından gürültü ekle.",
  why: "Gerilim sürekli değişebilir. Sayısal alıcı bu büyüklüğü iki duruma çevirir. Bu örnekte 0,3 voltun altı düşük, 0,7 voltun üstü yüksek kabul edilir. Arada güvenilir bir karar garanti edilmez. Farklı alıcıların eşikleri farklı olabilir.",
  tryIt:
    "0,8 V seç. Gürültü gerilimi iki yönde 0,2 V oynatırsa en düşük değer hangi bölgede kalır? Yüksek değeri güvenle iletmek için gerilimi artır.",
  initial: [5, 0],
  render([v, noise]) {
    noise = integer(noise, 1);
    const k = integer(v, 10),
      r = noise * 2;
    const lo = Math.max(0, k - r),
      hi = Math.min(10, k + r);
    const result = hi < 3 ? "0" : lo > 7 ? "1" : "?";
    const volts = (t: number) => tr(t / 10) + " V";
    let drawing = text(
      208,
      23,
      `Giriş ${volts(k)}   ·   Çıkış ${result}`,
      ink,
      19,
    );
    drawing +=
      box(30, 64, 108, 46, mint) +
      box(138, 64, 144, 46, "#f6d4a2", 0) +
      box(282, 64, 108, 46, "#b8cfeb");
    drawing +=
      text(84, 93, "Düşük", sea) +
      text(210, 93, "Belirsiz", brick) +
      text(336, 93, "Yüksek", blue);
    drawing += seq(11, (i) => {
      const x = 30 + i * 36;
      return (
        line(x, 111, x, 117, ink, 1) +
        ([0, 3, 7, 10].includes(i)
          ? text(x, 137, tr(i / 10))
          : text(x, 137, "·", ink, 14))
      );
    });
    const x = 30 + 36 * k;
    drawing +=
      line(30 + 36 * lo, 44, 30 + 36 * hi, 44, brick, 8) +
      line(x, 42, x, 64, ink, 2) +
      dot(x, 44, 7, cream, ink);
    return {
      art: picture(drawing, 420, 150),
      note: `${r ? volts(lo) + " ile " + volts(hi) + " arası" : volts(k)}. ${result === "?" ? "Sınır bölgesine değiyoruz. Güvenilir bir bit okuyamayız." : result === "1" ? "Giriş her durumda 0,7 V’un üstünde. Çıkış 1." : "Giriş her durumda 0,3 V’un altında. Çıkış 0."}`,
      controls: [
        move("−0,1 V", [Math.max(0, k - 1), noise]),
        move("+0,1 V", [Math.min(10, k + 1), noise]),
        move("Gürültü ±0,2 V", [k, r ? 0 : 1], !!r),
      ],
      step: k < 10 ? [k + 1, noise] : undefined,
    };
  },
};

const matrices: Activity = {
  title: "Koordinatları dönüştür",
  prompt:
    "Her adımda aynı matrisi uygula. Dört katsayıyı ve işlem sırasını değiştirebilirsin.",
  why: "Matris dört sayıyı iki satırda toplar. Soldaki sütun x ile, sağdaki y ile çarpılır. Satır toplamları yeni koordinatlardır. Sola çeyrek turda sonuç (−y, x) olur. Yatay genişletme yalnız ilk koordinatı ikiyle çarpar. Döndürme ile genişletmeyi yer değiştirmek son oku değiştirebilir.",
  tryIt:
    "(2, 1) noktasını dört kez çevir. Sonra (1, 0) için iki sırayı dene. Her sırada bir adım at. Birinde (0, 2), diğerinde (0, 1) bulabilirsin.",
  initial: [0, -1, 1, 0, 0, 0],
  render(v) {
    const m = v.slice(0, 4).map((n) => integer(n, 2, -2));
    while (m.length < 4) m.push(0);
    const [a, b, c, d] = m,
      p = integer(v[4], 1),
      n = integer(v[5], 4);
    const points = [[2 - p, 1 - p]];
    for (let i = 0; i < n; i++) {
      const [x, y] = points[i];
      points.push([a * x + b * y, c * x + d * y]);
    }
    const [x, y] = points[n],
      [px, py] = points[Math.max(0, n - 1)];
    const scale = 68 / Math.max(2, ...points.flat().map(Math.abs));
    const fig =
      line(15, 95, 179, 95, ink, 1) +
      line(97, 12, 97, 176, ink, 1) +
      text(174, 84, "x") +
      text(111, 18, "y") +
      points
        .map(([X, Y], i) => {
          const tx = 97 + X * scale,
            ty = 95 - Y * scale;
          return (
            line(
              97,
              95,
              tx,
              ty,
              i === n ? sea : blue,
              i === n ? 4 : 2,
              i === n ? "" : "4 5",
            ) + dot(tx, ty, 6, i === n ? sea : cream, i === n ? sea : blue)
          );
        })
        .join("") +
      text(310, 26, "Dönüşüm", ink, 18) +
      m
        .map((coef, i) => {
          const X = 247 + 65 * (i % 2),
            Y = 38 + 46 * Math.floor(i / 2);
          return tap(
            i,
            box(X, Y, 61, 41, cream) + text(X + 30, Y + 28, coef, sea, 23),
          );
        })
        .join("") +
      text(310, 160, `(${x}, ${y})`, sea, 21);
    return {
      art: picture(fig, 404, 188),
      controls: [
        ...m.map((t, i) =>
          move(`${"abcd"[i]} = ${t}`, [
            ...m.map((val, j) => (i === j ? (t === 2 ? -2 : t + 1) : val)),
            p,
            0,
          ]),
        ),
        move("Çeyrek tur", [0, -1, 1, 0, p, 1]),
        move("Önce genişlet", [0, -1, 2, 0, 1, 1]),
        move("Önce döndür", [0, -2, 1, 0, 1, 1]),
        move(p ? "(2, 1) seç" : "(1, 0) seç", [...m, 1 - p, 0]),
      ],
      note: n
        ? `${n}. adım · (${px}, ${py}) → (${x}, ${y}). İlk satırda ${a} × ${px} + ${b} × ${py} = ${x}.`
        : `Başlangıç (${x}, ${y}). Soldan sağa üstte a ve b, altta c ve d var. Her dokunuş bir katsayıyı değiştirir.`,
      step: n < 4 ? [...m, p, n + 1] : undefined,
    };
  },
};

// The classic map is undirected. Regenerate the traversal after an edit;
// marking on enqueue (BFS) or entry (DFS) also prevents cycling along A-D.
const edgePairs = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [0, 3],
  [3, 4],
];
const letters = "ABCDE";
function visit(mask: number, deep: boolean, reverse: boolean) {
  const adj: number[][] = [[], [], [], [], []];
  edgePairs.forEach(([a, b], i) => {
    if (mask & (1 << i)) {
      adj[a].push(b);
      adj[b].push(a);
    }
  });
  for (const row of adj) row.sort((a, b) => (reverse ? b - a : a - b));
  const seen = new Set<number>();
  const steps: { at: number; pending: number[] }[] = [];
  if (deep) {
    const enter = (at: number, path: number[]) => {
      seen.add(at);
      steps.push({ at, pending: path.concat(at) });
      for (const k of adj[at]) if (!seen.has(k)) enter(k, path.concat(at));
    };
    enter(0, []);
  } else {
    const pending = [0];
    seen.add(0);
    while (pending.length) {
      const at = pending.shift()!;
      for (const k of adj[at])
        if (!seen.has(k)) {
          seen.add(k);
          pending.push(k);
        }
      steps.push({ at, pending: [...pending] });
    }
  }
  return steps;
}
function traversal(startDeep: boolean): Activity {
  return {
    title: startDeep ? "Bir dalın sonuna kadar" : "Katman katman keşif",
    prompt:
      "A’dan başla. Haritada bir bağlantıyı açıp kapat, ardından gezinmeyi adım adım izle.",
    why: startDeep
      ? "Derinlik öncelikli arama, ilk komşuya girip orada yeni bir komşu arar. Çıkmazda son ayrımdan devam eder. Yığın burada henüz dönmediğimiz çağrıları tutar. Daha önce girilen düğüm yeniden çağrılmaz. Yol bulunabilir, ama en az kenarlı olacağı garanti edilmez."
      : "Genişlik öncelikli arama önce yakın komşuları ziyaret eder. Yeni keşifler kuyruğun sonuna eklenir. Kayıt kuyruğa girerken işaretlenir. Böylece birden fazla yol aynı noktaya çıksa bile o nokta kuyrukta bir kez yer alır. Kenar bedelleri eşitse ilk keşif en az adımlı yolu verir.",
    tryIt:
      "A ile D’yi bağlayıp bir çevrim kur. C ile E arasındaki bağı kes. E’ye başka bir yoldan ulaşmak için D ile E’yi bağla. Şimdi aynı haritayı öteki yöntemle gez.",
    initial: [15, +startDeep, 0, 0],
    render(v) {
      const mask = integer(v[0], 63),
        deep = integer(v[1], 1),
        rev = integer(v[2], 1);
      const frames = visit(mask, !!deep, !!rev),
        n = integer(v[3], frames.length);
      const visible = frames.slice(0, n),
        path = visible.map((f) => f.at);
      const points = [
        [52, 83],
        [174, 30],
        [174, 136],
        [317, 30],
        [317, 136],
      ];
      const draw =
        edgePairs
          .map(([a, b], i) => {
            const [x, y] = points[a],
              [X, Y] = points[b],
              present = mask & (1 << i);
            return tap(
              i,
              line(
                x,
                y,
                X,
                Y,
                present ? (i === 4 ? brick : sea) : "#ad9d82",
                present ? 4 : 2,
                present ? "" : "5 6",
              ) + line(x, y, X, Y, "transparent", 19),
            );
          })
          .join("") +
        points
          .map(([x, y], k) => {
            const index = path.indexOf(k);
            return (
              dot(
                x,
                y,
                21,
                index < 0 ? cream : index === n - 1 ? apricot : mint,
                ink,
              ) +
              text(x, y + 6, letters[k], ink, 20, 700) +
              (index >= 0
                ? dot(x + 24, y - 11, 12, sea) +
                  text(x + 24, y - 6, index + 1, cream, 14)
                : "")
            );
          })
          .join("");
      const names = (a: number[]) => a.map((x) => letters[x]).join(" ") || "∅";
      const head = deep ? "DFS" : "BFS",
        note =
          n === frames.length
            ? `${head} · ${names(path)}. ${n === 5 ? "Tüm noktaları birer kez gezdin." : "Ulaşılamayanlar " + names([0, 1, 2, 3, 4].filter((i) => !path.includes(i))) + "."}`
            : `${head} · ${n ? names(path) : "A’dan başla"}. ${deep ? "Çağrı yığını" : "Kuyruk"} · ${names(n ? visible[n - 1].pending : deep ? [] : [0])}.`;
      return {
        art: picture(draw, 382, 166),
        note,
        step: n < frames.length ? [mask, deep, rev, n + 1] : undefined,
        controls: [
          ...edgePairs.map(([a, b], i) =>
            move(
              letters[a] + "–" + letters[b],
              [mask ^ (1 << i), deep, rev, 0],
              !!(mask & (1 << i)),
            ),
          ),
          move(deep ? "Genişlik (BFS)" : "Derinlik (DFS)", [
            mask,
            1 - deep,
            rev,
            0,
          ]),
          move(rev ? "A’dan Z’ye" : "Z’den A’ya", [mask, deep, 1 - rev, 0]),
          move("Sırayı göster", [mask, deep, rev, frames.length]),
        ],
      };
    },
  };
}

// Use the same graph for both objectives. Unit edge costs give the hop count.
// All input weights here are positive, as required by Dijkstra's algorithm.
const roads = [
  [0, 1],
  [1, 2],
  [0, 2],
];
function routes(weights: number[], byHops: boolean) {
  const dist = [0, Infinity, Infinity],
    done: number[] = [],
    paths = [[0], [], []];
  const traces: { done: number[]; dist: number[]; path: number[] }[] = [];
  do {
    const at = [0, 1, 2]
      .filter((x) => !done.includes(x))
      .sort((a, b) => dist[a] - dist[b])[0];
    if (!Number.isFinite(dist[at])) break;
    done.push(at);
    roads.forEach(([a, b], i) => {
      const to = at === a ? b : at === b ? a : -1;
      if (to < 0 || !weights[i] || done.includes(to)) return;
      const alt = dist[at] + (byHops ? 1 : weights[i]);
      if (alt < dist[to]) {
        dist[to] = alt;
        paths[to] = paths[at].concat(to);
      }
    });
    traces.push({ done: [...done], dist: [...dist], path: [...paths[2]] });
  } while (!done.includes(2));
  return traces;
}
function coins(base: number[], goal: number): Frame {
  const units = [4, 3, 1],
    best: number[][] = [[]],
    greedy: number[] = [];
  let left = goal;
  for (const unit of units)
    while (left >= unit) {
      greedy.push(unit);
      left -= unit;
    }
  for (let n = 1; n <= goal; n++) {
    best.push(
      units
        .filter((c) => c <= n)
        .map((c) => [c, ...best[n - c]])
        .sort((a, b) => a.length - b.length)[0],
    );
  }
  const row = (items: number[], label: string, y: number) =>
    text(10, y + 6, label, ink, 17, 600, "start") +
    items
      .map(
        (v, i) =>
          dot(185 + i * 48, y, 20, "#fadca3", brick) +
          text(185 + i * 48, y + 6, v),
      )
      .join("") +
    text(367, y + 6, items.length + " adet", sea, 16);
  const result = best[goal];
  return {
    art: picture(
      text(210, 20, `Hedef ${goal}  ·  Paralar 1, 3, 4`, ink, 19) +
        row(greedy, "Önce büyük", 58) +
        row(result, "En az parça", 110) +
        text(
          210,
          157,
          "En az adet  ·  " +
            best.map((a, i) => i + "→" + a.length).join("   "),
          ink,
          14,
        ),
    ),
    controls: [
      move("Hedef " + goal, [...base, goal === 8 ? 1 : goal + 1]),
      move("Yollara dön", [...base, 0]),
    ],
    note: `Büyükten başlarsan ${greedy.join(" + ")}. Her küçük toplamın en iyi çözümünü saklarsan ${result.join(" + ")}. ${result.length < greedy.length ? "En büyük ilk adım fazladan para kullandırdı." : "Bu hedefte iki yöntem de aynı sayıda parça buldu."}`,
  };
}
const shortest: Activity = {
  title: "En az durak mı, en kısa yol mu?",
  prompt:
    "Haritadaki uzunluklara dokun. A’dan C’ye giderken hedefi değiştir ve yolu izle.",
  why: "Yoldaki her çizgi bir kenar. Her kenarı bir adım sayarsan genişlik öncelikli aramanın bulduğu en az adım sayısına ulaşırsın. Dijkstra yönteminde sıradaki nokta, başlangıca bilinen toplam uzaklığı en küçük olandır. Bu mesafe kesinleşir. Negatif kenar maliyetlerinde bu güvence kalkar.",
  tryIt:
    "Doğrudan yol 9 iken 2 ve 3 birimlik yolları birleştir. Çevrimi açıp kapat. Para örneğinde 6 için neden önce en büyük parçayı almanın pahalıya geldiğini gör.",
  initial: [2, 3, 9, 0, 0, 0],
  render(v) {
    const weights = [0, 1, 2].map((i) => integer(v[i], 9, i === 2 ? 0 : 1));
    const hops = integer(v[3], 1),
      frames = routes(weights, !!hops),
      n = integer(v[4], frames.length - 1),
      goal = integer(v[5], 8);
    if (goal) return coins([...weights, hops, n], goal);
    const { done, dist, path } = frames[n];
    const positions = [
      [40, 96],
      [200, 26],
      [360, 96],
    ];
    const used = roads.map(([a, b]) =>
      path.some((p, i) => p === a && path[i + 1] === b),
    );
    const total = weights.reduce((s, v, i) => s + (used[i] ? v : 0), 0);
    const art =
      roads
        .map(([a, b], i) => {
          const [x, y] = positions[a],
            [X, Y] = positions[b],
            mx = (x + X) / 2,
            my = (y + Y) / 2;
          return tap(
            i,
            line(
              x,
              y,
              X,
              Y,
              used[i] ? sea : tan,
              used[i] ? 6 : 3,
              weights[i] ? "" : "6 6",
            ) +
              dot(mx, my, 17, cream, ink) +
              text(mx, my + 6, weights[i] || "×", ink, 18),
          );
        })
        .join("") +
      positions
        .map(
          ([x, y], i) =>
            dot(x, y, 21, done.includes(i) ? mint : cream, ink) +
            text(x, y + 6, letters[i], ink, 20),
        )
        .join("") +
      text(
        200,
        146,
        `${hops ? "Adım" : "Uzaklık"}   ·   ${dist.map((d, i) => letters[i] + " " + (Number.isFinite(d) ? d : "∞")).join("     ")}`,
        ink,
        18,
      );
    const end = n === frames.length - 1;
    const controls = roads.map(([a, b], i) =>
      move(letters[a] + "–" + letters[b] + " " + (weights[i] || "yok"), [
        ...weights.map((w, j) =>
          j !== i ? w : w === 9 ? (i === 2 ? 0 : 1) : w + 1,
        ),
        hops,
        0,
        0,
      ]),
    );
    return {
      art: picture(art, 400, 160),
      controls: [
        ...controls,
        move(hops ? "En kısa yol" : "En az adım", [...weights, 1 - hops, 0, 0]),
        move("Sonuç", [...weights, hops, frames.length - 1, 0]),
        move("Para örneği", [...weights, hops, n, 6]),
      ],
      note: `Kesinleşenler · ${done.map((i) => letters[i]).join(" ")}. ${end ? "Sonuç" : "Şimdilik"} ${path.length ? path.map((i) => letters[i]).join(" → ") + ", " + (path.length - 1) + " adım, " + total + " birim." : "C’ye giden yol keşfedilmedi."}`,
      step: end ? undefined : [...weights, hops, n + 1, 0],
    };
  },
};

const join: Activity = {
  title: "Sipariş kime ait?",
  prompt:
    "İki tablonun kodlarını eşleştir. İç ve sol birleştirmenin çıkardığı satırları karşılaştır.",
  why: "Sipariş tablosunda bir müşteri kodu saklarız. İç birleştirme (INNER JOIN) yalnızca iki yanda aynı kodu bulduğu satır çiftlerini getirir. Sol birleştirme (LEFT JOIN) tüm siparişleri korur. Karşılık yoksa ad hücresine NULL gelir. Bu işaret bilginin eksik olduğunu söyler.",
  tryIt:
    "13 numaralı müşteriyi ekle. Sonra aynı kodun iki farklı kişide bulunduğu hatalı tabloyu dene. Tek sipariş neden iki sonuca çıktı? Müşteri kodunu benzersiz yapmak bu hatayı önler.",
  initial: [0, 0, 0, 0],
  render(v) {
    const [left, known, dup, repeat] = [0, 1, 2, 3].map((i) =>
      integer(v[i], 1),
    );
    const orders = [12, repeat ? 12 : 13];
    const customers = [
      { id: 12, name: "Ada" },
      ...(known ? [{ id: 13, name: "Ece" }] : []),
      ...(dup ? [{ id: 12, name: "Can" }] : []),
    ];
    const results = orders.flatMap((id, i) => {
      const matches = customers.filter((c) => c.id === id).map((c) => c.name);
      if (!matches.length && left) matches.push("NULL");
      return matches.map((name) => ({ no: i + 1, id, name }));
    });
    const table = (x: number, w: number, title: string, rows: string[]) =>
      box(x, 7, w, 30, ink) +
      text(x + w / 2, 28, title, cream, 16) +
      rows
        .map(
          (s, i) =>
            box(x, 40 + 32 * i, w, 29, s.includes("NULL") ? "#fad4b0" : cream) +
            text(
              x + w / 2,
              60 + 32 * i,
              s,
              s.includes("NULL") ? brick : ink,
              16,
            ),
        )
        .join("");
    let art =
      table(
        3,
        96,
        "Sipariş",
        orders.map((id, i) => "#" + (i + 1) + " · " + id),
      ) +
      table(
        142,
        98,
        "Müşteri",
        customers.map((c) => c.id + " " + c.name),
      ) +
      table(
        263,
        151,
        left ? "LEFT JOIN" : "INNER JOIN",
        results.map((r) => "#" + r.no + " · " + r.id + " · " + r.name),
      );
    orders.forEach((id, i) =>
      customers.forEach((c, j) => {
        if (id === c.id)
          art += line(99, 54 + 32 * i, 141, 54 + 32 * j, i ? blue : sea, 3);
      }),
    );
    art += text(118, 159, results.length + " sonuç satırı", sea, 18);
    return {
      art: picture(art, 420, 172),
      note: `${left ? "Sol" : "İç"} birleştirme · ${results.length} satır. ${results.map((r) => "#" + r.no + " " + r.name).join(", ")}. ${dup ? "12 iki kişide var. Eşleşme çoğaldı." : known || repeat ? "Her siparişin bir karşılığı var." : left ? "13 için ad bulunamadı." : "13 eşleşmedi, ikinci sipariş görünmüyor."}`,
      controls: [
        move("İç", [0, known, dup, repeat], !left),
        move("Sol", [1, known, dup, repeat], !!left),
        move("13 · Ece", [left, 1 - known, dup, repeat], !!known),
        move("İkinci 12", [left, known, 1 - dup, repeat], !!dup),
        move("İki sipariş de 12", [left, known, dup, 1 - repeat], !!repeat),
      ],
    };
  },
};

// A single transfer with private provisional writes. A commit publishes both.
// Cut power in either provisional phase or after commit and recover on demand.
const transfer: Activity = {
  title: "İki yazma, tek aktarım",
  prompt:
    "A’dan B’ye aktar. İlk yazmanın ardından bağlantıyı kesip geri al. Sonra iki yazmayı da onayla.",
  why: "Bir işlem iki değişikliği tek bir karar altında toplar. A’dan düşülen tutar henüz B’ye yazılmamış olabilir. Buradaki okur yalnızca kalıcı bakiyeleri görür. Kesintiden sonra günlüğe bakılır. Onay kaydı yoksa geçici değişiklikler geri alınır. Onay varsa iki bakiye de korunur.",
  tryIt:
    "İkinci yazmayı yapıp onaydan hemen önce kesinti oluştur. Toplam doğruyken bile neden geri alma gerektiğini izle. Ardından onaydan sonraki kesintiyi dene ve ikisini karşılaştır.",
  initial: [0, 10],
  render(v) {
    const phase = integer(v[0], 8),
      amount = integer(v[1], 70, 1);
    // 0 start, 1..3 writes and commit, 4..6 cut, 7 undo, 8 recovered commit
    const cut = phase >= 4 && phase <= 6,
      stage = cut ? phase - 3 : phase === 7 ? 0 : phase === 8 ? 3 : phase;
    const durable = stage === 3;
    const a = 70 - (stage >= 1 ? amount : 0),
      b = 20 + (stage >= 2 ? amount : 0);
    const x = durable ? a : 70,
      y = durable ? b : 20;
    const row = (label: string, X: number, Y: number, top: number, c: string) =>
      text(12, top + 28, label, ink, 17, 600, "start") +
      [X, Y, X + Y]
        .map(
          (t, i) =>
            box(122 + 97 * i, top, 90, 42, c) +
            text(167 + 97 * i, top + 29, t, ink, 21),
        )
        .join("");
    const art =
      ["A", "B", "Toplam"].map((s, i) => text(167 + 97 * i, 20, s)).join("") +
      row("İşlem", a, b, 29, a + b === 90 ? cream : "#f7ceac") +
      row("Kalıcı", x, y, 78, mint) +
      text(
        208,
        150,
        cut
          ? "Kesinti · günlük duruyor"
          : durable
            ? "Günlük · onaylandı"
            : stage
              ? "Günlük · onay bekliyor"
              : "Günlük · açık aktarım yok",
        cut ? brick : sea,
        18,
      );
    const note = cut
      ? durable
        ? "Onay günlüğe geçti. Yeniden açınca iki yazma da korunacak."
        : "Onay yok. Geçici yazmaları geri al."
      : [
          `A’da 70, B’de 20 var. ${amount} birim aktarabilirsin.`,
          `A’dan ${amount} düştü. İşlemde toplam ${a + b}, okur hâlâ 70 ve 20 görüyor.`,
          `B’ye ${amount} eklendi. Onay öncesinde kalıcı değerler hâlâ 70 ve 20.`,
          `Onaylandı. A’da ${x}, B’de ${y} var. Toplam 90.`,
          "",
          "",
          "",
          "Geri alındı. A’da 70, B’de 20 var. Toplam 90.",
          `Kayıt korundu. A’da ${x}, B’de ${y} var. Toplam 90.`,
        ][phase];
    const controls: Move[] = [];
    const next = phase < 3 ? phase + 1 : cut ? (durable ? 8 : 7) : null;
    if (next !== null)
      controls.push(
        move(
          cut
            ? durable
              ? "Yeniden aç"
              : "Geri al"
            : ["A’dan düş", "B’ye ekle", "Onayla"][phase],
          [next, amount],
        ),
      );
    if (phase >= 1 && phase <= 3)
      controls.push(move("Kesinti", [phase + 3, amount]));
    if (!cut)
      controls.push(
        phase === 0
          ? move("Tutar " + amount, [
              0,
              amount >= 70 ? 10 : Math.min(70, amount + 10),
            ])
          : move(phase < 3 ? "Geri al" : "Baştan dene", [
              phase < 3 ? 7 : 0,
              amount,
            ]),
      );
    return {
      art: picture(art, 420, 166),
      note,
      controls,
      step: next === null ? undefined : [next, amount],
    };
  },
};

// Resolve the field that changed on both sides, then render and verify what
// would be committed. The two acceptance checks are independent.
const clash: Activity = {
  title: "İki dal aynı satırı değiştirdi",
  prompt:
    "Mavi bir zemin ve turuncu bir düğme isteniyor. İki dalı aç, satırı çöz ve çalıştır.",
  why: "Git ortak kayıt C1 ile iki dalı karşılaştırır. İki ekip aynı satırı farklı biçimlerde düzenlerse birleştirme durabilir. Burada iki düzenleme de tek başına geçerli. Tasarım amacını biliyorsan iki rengi ayrı alanlara taşıyabilirsin. Davranışı görmek için sonucu çalıştır.",
  tryIt:
    "Önce yalnız bir dalı seç ve dene. Hangi gereksinim karşılanmadı? Çözümü geri alıp renkleri ayır. Sonucu yeniden çalıştır. Birleşik kayıt C4 iki daldan da gelir.",
  initial: [0, 0, 0],
  render(v) {
    const branches = integer(v[0], 1),
      choice = branches ? integer(v[1], 3) : 0,
      tested = choice ? integer(v[2], 1) : 0;
    const bg = choice === 2 ? "turuncu" : choice ? "mavi" : "gri",
      accent = choice === 3 ? "turuncu" : "beyaz";
    const block = (
      x: number,
      y: number,
      w: number,
      copy: string,
      c: string = cream,
      fg = ink,
    ) => box(x, y, w, 35, c) + text(x + w / 2, y + 23, copy, fg, 16);
    const base = block(118, 2, 178, "C1 · zemin = gri", "#d2d2d2");
    let art = branches
      ? line(208, 35, 104, 61) +
        line(208, 35, 312, 61) +
        base +
        block(4, 56, 199, "C2 · zemin = mavi", blue, cream) +
        block(212, 56, 198, "C3 · zemin = turuncu", apricot)
      : base;
    if (!branches)
      art += text(208, 101, "İki ekibin başlangıç dosyası", ink, 18);
    else if (!choice)
      art += text(208, 141, "Aynı satırda iki farklı değer", brick, 18);
    else {
      art +=
        box(4, 106, 213, 66, cream) +
        text(110, 130, "zemin = " + bg) +
        text(110, 157, "düğme = " + accent);
      art += tested
        ? box(230, 106, 180, 66, bg === "mavi" ? blue : apricot) +
          block(267, 121, 106, "Kaydet", accent === "turuncu" ? apricot : cream)
        : text(320, 145, "Taslak", ink, 18);
    }
    const controls: Move[] = branches
      ? [
          move("C2’yi al", [1, 1, 0], choice === 1),
          move("C3’ü al", [1, 2, 0], choice === 2),
          move("Renkleri ayır", [1, 3, 0], choice === 3),
        ]
      : [move("Dalları aç", [1, 0, 0])];
    if (choice)
      controls.push(
        move("Çalıştır", [1, choice, 1]),
        move("Çözümü geri al", [1, 0, 0]),
      );
    const success = bg === "mavi" && accent === "turuncu";
    const note = !branches
      ? "C1’de zemin gri. İki ekip de bu satırı değiştirecek."
      : !choice
        ? "C2 mavi, C3 turuncu bir zemin istiyor. Birleştirme kararını sen ver."
        : !tested
          ? `Taslakta zemin ${bg}, düğme ${accent}. Sonucu çalıştırıp davranışa bak.`
          : success
            ? "C4 için taslak hazır. Zemin mavi ve düğme turuncu. İki koşul da sağlandı."
            : `Zemin ${bg}, düğme ${accent}. ${bg !== "mavi" ? "Zemin mavi olmalı. " : ""}Düğme turuncu olmalı.`;
    return {
      art: picture(art, 414, 180),
      note,
      controls,
      step: !branches
        ? [1, 0, 0]
        : choice && !tested
          ? [1, choice, 1]
          : undefined,
    };
  },
};
const staging: Activity = {
  title: "Hangi dosyayı kaydettin?",
  prompt:
    "A’yı hazırla. Dosyayı B yap. Tekrar hazırlamadan kaydet ve üç kopyayı karşılaştır.",
  why: "Dosyayı düzenlediğinde çalışma alanı değişir. Git ile hazırladığında dosyanın o andaki içeriği hazırlama alanına geçer. Kayıt bu alandaki anlık görüntüden çıkar. Dosyaya sonradan eklediğin satırlar bir sonraki hazırlama işlemine kadar çalışma alanında kalır.",
  tryIt:
    "İlk kayıtta A, dosyada B gör. Şimdi B’yi de hazırlayıp kaydet. İki dal aynı satırı değiştirirse ne olacağını görmek için çatışma deneyini aç. Yaptığın kayda geri dönebilirsin.",
  initial: [1, 0, 0, 0],
  render(v) {
    const file = integer(v[0], 2, 1),
      index = integer(v[1], 2),
      saved = integer(v[2], 2);
    const base = [file, index, saved];
    if (integer(v[3], 1)) {
      const frame = clash.render(v.slice(4)),
        to = (state: number[]) => [...base, 1, ...state];
      return {
        ...frame,
        controls: [
          ...frame.controls.map((m) => ({ ...m, next: to(m.next) })),
          move("Dosyaya dön", [...base, 0]),
        ],
        step: frame.step && to(frame.step),
      };
    }
    const name = (k: number) => ["boş", "A", "B"][k];
    const art =
      pads(3, (i) => [["Dosya", "Hazırlanan", "Son kayıt"][i], name(base[i])]) +
      text(129, 115, "hazırla →", sea, 16) +
      text(275, 115, "kaydet →", sea, 16) +
      text(
        204,
        154,
        index !== file
          ? "Dosyada hazırlanmamış değişiklik var"
          : index !== saved
            ? "Hazırlanan sürüm kayda hazır"
            : "Üç kopya aynı",
        ink,
        17,
      );
    const controls = [
      move("Hazırla", [file, file, saved, 0]),
      move("Dosyayı " + name(3 - file) + " yap", [3 - file, index, saved, 0]),
    ];
    if (index && saved !== index)
      controls.push(move("Kaydet", [file, index, index, 0]));
    controls.push(move("Çatışmayı dene", [...base, 1, ...clash.initial]));
    return {
      art: picture(art, 410, 167),
      note: `Dosya ${name(file)}, hazırlanan ${name(index)}, kayıt ${name(saved)}. ${!index ? "Önce dosyayı hazırla." : saved === index && file !== index ? "Yeni içerik kayda girmedi. Önce onu da hazırla." : index === saved ? "Bekleyen değişiklik yok." : "Kaydedersen " + name(index) + " geçmişe girer."}`,
      controls,
      step: !index
        ? [file, file, saved, 0]
        : !saved && file === 1 && index === 1
          ? [2, index, saved, 0]
          : saved !== index
            ? [file, index, index, 0]
            : index !== file
              ? [file, file, saved, 0]
              : undefined,
    };
  },
};

const pipeline: Activity = {
  title: "İki komut, kaç çevrim?",
  prompt:
    "MOV, R0’a 5 yazar. INC bir artırır. INC’nin hedefini değiştir ve beklemeleri say.",
  why: "Bir çevrim bir saat vuruşudur. Bu işlemcide her komut alma, çözme, yürütme, bellek ve yazma aşamalarından geçer. Boru hattında farklı komutlar aynı anda farklı aşamalarda ilerler. Aynı yazmaç gerekiyorsa ikinci komut, birincinin yazdığı çevrimde okuyabilir. İletim açıksa sonucu yürütmeden doğrudan alabilir.",
  tryIt:
    "INC önce R0’ı okusun. Çizelgedeki bekleme işaretlerini bul. Hedefi R1 yapınca neler değişti? İletimi aç ve iki hedefi karşılaştır. İki yazmaç da başlangıçta sıfır.",
  initial: [0, 0, 0],
  render(v) {
    const independent = integer(v[0], 1),
      forward = integer(v[1], 1),
      t = integer(v[2], 10);
    const code = ["A", "Ç", "Y", "B", "K"];
    const stalls = independent || forward ? 0 : 2;
    const pipe = ["", code[0], ...Array(stalls).fill("·"), ...code.slice(1)];
    const serial = [...Array(5).fill(""), ...code];
    const exec = (end: number) =>
      independent
        ? [t >= 5 ? 5 : 0, t >= end ? 1 : 0]
        : [t >= end ? 6 : t >= 5 ? 5 : 0, 0];
    const row = (y: number, items: string[], name: string) =>
      text(7, y + 19, name, ink, 14, 600, "start") +
      items
        .map((s, i) =>
          !s
            ? ""
            : box(
                91 + i * 32,
                y,
                29,
                26,
                s === "·" ? apricot : i < t ? mint : cream,
                4,
              ) + text(106 + i * 32, y + 19, s, ink, s === "·" ? 23 : 16),
        )
        .join("");
    const label = (y: number, kind: string, end: number) =>
      text(7, y, `${kind} · ${end} çevrim`, ink, 16, 700, "start") +
      text(
        396,
        y,
        `R0 = ${exec(end)[0]}    R1 = ${exec(end)[1]}`,
        sea,
        16,
        700,
        "end",
      );
    const second = "INC R" + independent;
    const art =
      (t ? box(90 + (t - 1) * 32, 0, 31, 207, "#e2be86") : "") +
      seq(10, (i) => text(106 + i * 32, 14, i + 1, ink, 14)) +
      label(34, "Sıralı", 10) +
      row(40, code, "MOV R0") +
      row(69, serial, second) +
      label(120, "Boru hattı", pipe.length) +
      row(126, code, "MOV R0") +
      row(155, pipe, second) +
      text(207, 202, "A al   Ç çöz   Y yürüt   B bellek   K kaydet", ink, 15);
    const note = `${t}. çevrim · Sıralı 10, boru hattı ${pipe.length} çevrim. ${stalls ? stalls + " bekleme, noktayla işaretli." : independent ? "Hedefler ayrı, bekleme yok." : "İletim sayesinde bekleme yok."} Hatta R0 = ${exec(pipe.length)[0]}, R1 = ${exec(pipe.length)[1]}.`;
    return {
      art: picture(art, 418, 209),
      note,
      controls: [
        move("INC R0", [0, forward, 0], !independent),
        move("INC R1", [1, forward, 0], !!independent),
        move("İletim", [independent, 1 - forward, 0], !!forward),
        move(t === 10 ? "Başa sar" : "Sona git", [
          independent,
          forward,
          t === 10 ? 0 : 10,
        ]),
      ],
      step: t < 10 ? [independent, forward, t + 1] : undefined,
    };
  },
};

const replication: Activity = {
  title: "Sipariş hangi kopyada?",
  prompt:
    "A’ya yeni bir sipariş yaz. B’den oku, saati ilerlet ve aynı okumayı tekrarla.",
  why: "İlk sunucu A yazmayı kabul eder, ikinci sunucu B ise değişiklikleri sonradan uygular. Bu iki olay arasında B eski sipariş sayısını döndürür. Gecikme geçen süredir. Uygulamanın güncellik ihtiyacına göre birincil sunucudan okumak veya kopyayı beklemek gerekebilir.",
  tryIt:
    "Üç saniyelik gecikmede iki saniye sonra iki sunucuyu ayrı ayrı oku. Bir saniye daha ilerle. Şimdi gecikmeyi sıfır yapıp en baştan dene. Bu deneyde başka sipariş gelmiyor.",
  initial: [3, 0, 0],
  render(v) {
    const lag = integer(v[0], 5),
      tick = integer(v[1], lag + 1),
      from = integer(v[2], 2);
    const elapsed = Math.max(0, tick - 1),
      applied = !!tick && elapsed === lag;
    const a = tick ? 3 : 2,
      b = applied ? 3 : 2;
    const label = tick
      ? applied
        ? "Kopya güncel"
        : `${lag - elapsed} sn kaldı`
      : "Yazma bekleniyor";
    const art =
      box(8, 25, 93, 86, cream) +
      box(317, 25, 93, 86, cream) +
      text(54, 53, "A", ink, 20) +
      text(363, 53, "B", ink, 20) +
      text(54, 90, a, sea, 30) +
      text(363, 90, b, a === b ? sea : brick, 30) +
      text(209, 29, "Gecikme " + lag + " sn", ink, 17) +
      line(101, 65, 317, 65, tan, 5) +
      line(307, 60, 317, 65) +
      line(307, 70, 317, 65) +
      (tick
        ? dot(111 + 196 * (lag ? elapsed / lag : 1), 65, 10, apricot, brick)
        : "") +
      text(209, 102, label, ink, 16) +
      text(
        209,
        145,
        from
          ? `${from === 1 ? "A’dan" : "B’den"} okunan · ${from === 1 ? a : b} sipariş`
          : "Bir sunucu seçip oku",
        ink,
        18,
      );
    const next = tick < lag + 1 ? [lag, tick + 1, 0] : undefined;
    const controls = [
      move("A’dan oku", [lag, tick, 1], from === 1),
      move("B’den oku", [lag, tick, 2], from === 2),
      move("Gecikme " + lag + " sn", [(lag + 1) % 6, 0, 0]),
    ];
    if (!tick) controls.unshift(move("A’ya yaz", [lag, 1, 0]));
    else controls.push(move("Yeniden", [lag, 0, 0]));
    const note = `${tick ? "Yazmadan " + elapsed + " sn sonra" : "Başlangıç"} · A’da ${a}, B’de ${b} sipariş. ${from ? (from === 1 ? "A’dan " + a : "B’den " + b) + " okudun. " : ""}${from === 2 && a > b ? "Bu eski sonuç." : label + "."}`;
    return { art: picture(art, 420, 163), controls, note, step: next };
  },
};
const speed: Activity = {
  title: "Daha çok işçi daha hızlı mı?",
  prompt:
    "İşçi sayısını artır. Sonra iletişim süresini değiştirip toplamın nasıl etkilendiğini izle.",
  why: "Bir işçi 20 dakika hazırlık, 80 dakika görüntü işleme yapıyor. Hazırlık tek başına yürür. Görüntüler eşit paylaştırılabilir. Bu nedenle iletişim ücretsiz olsa bile hızlanma en çok beş kata yaklaşır. Bu modelde her ek işçi için veriyi göndermek ayrıca zaman alıyor ve gönderimler sırayla yapılıyor.",
  tryIt:
    "İletim gideri yokken dört ve sekiz işçiyi kıyasla. Ardından her ek işçi için dört dakika ekle. Sekiz işçi hâlâ avantajlı mı? Hızlanmayı görmek için 100’ü yeni toplam süreye böl.",
  initial: [2, 0],
  render(v) {
    const n = integer(v[0], 4),
      overhead = integer(v[1], 8);
    const count = 1 << n;
    const duration = (workers: number) => [
      20,
      80 / workers,
      overhead * (workers - 1),
    ];
    const total = (w: number) => duration(w).reduce((a, b) => a + b, 0);
    const max = Math.max(100, total(16));
    const colors = [blue, sea, brick];
    const bars = seq(5, (i) => {
      const w = 1 << i,
        y = 8 + i * 29;
      let x = 53;
      const parts = duration(w)
        .map((minutes, j) => {
          const width = (minutes / max) * 275;
          const rect = box(x, y, width, 17, colors[j], 0);
          x += width;
          return rect;
        })
        .join("");
      return tap(
        i,
        (i === n ? box(4, y - 4, 410, 25, cream) : "") +
          text(42, y + 14, w, ink, 16, i === n ? 800 : 500, "end") +
          parts +
          text(
            338,
            y + 14,
            total(w) + " dk",
            ink,
            16,
            i === n ? 800 : 500,
            "start",
          ),
      );
    });
    const data = duration(count);
    const art =
      bars +
      data
        .map((t, i) =>
          text(
            [69, 208, 345][i],
            170,
            ["Hazırlık", "İşleme", "İletim"][i] + " " + t,
            colors[i],
            16,
          ),
        )
        .join("");
    const best = Math.min(...[1, 2, 4, 8, 16].map(total));
    return {
      art: picture(art, 420, 183),
      note: `${count} işçi · ${data.join(" + ")} = ${total(count)} dk. Hızlanma ${tr(100 / total(count), 2)} kat. ${best === total(count) ? "Buradaki en kısa süre." : "En kısa süre " + best + " dk."}`,
      controls: [
        ...[1, 2, 4, 8, 16].map((w, i) =>
          move(w + " işçi", [i, overhead], i === n),
        ),
        move("Ek işçi başına " + overhead + " dk", [
          n,
          overhead >= 8 ? 0 : overhead + 1,
        ]),
        move("Ücretsiz iletim", [n, 0], !overhead),
      ],
      step: n < 4 ? [n + 1, overhead] : undefined,
    };
  },
};

export const precision: Record<number, Activity> = {
  12: thresholds,
  47: pipeline,
  164: traversal(false),
  165: traversal(true),
  186: matrices,
  299: join,
  304: transfer,
  307: replication,
  315: clash,
  335: speed,
};
export const crossLabs: Record<number, Activity> = {
  51: shortest,
  55: join,
  62: transfer,
  64: staging,
};
