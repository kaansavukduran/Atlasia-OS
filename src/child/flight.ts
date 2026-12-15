import {
  type Step,
  type Target,
  hit,
  at,
  disk,
  box,
  line,
  dots,
  bird,
  apple,
  ink,
  gold,
  teal,
  cream,
} from "./kit";

// Her komut sağa (0) veya yukarı (1) bir kare götürür. Çizim, düzeltme
// ipucu ve sonuç aynı yolun izlenmesiyle belirlenir.
export type Flight = { program: number[]; ran: number };
function walk({ program, ran }: Flight) {
  let x = 0,
    y = 0,
    blocked = -1;
  const path = [[x, y]];
  for (let i = 0; i < ran; i++) {
    const nextX = x + (program[i] === 0 ? 1 : 0),
      nextY = y + (program[i] === 1 ? 1 : 0);
    if (nextX > 2 || nextY > 1) {
      blocked = i;
      break;
    }
    x = nextX;
    y = nextY;
    path.push([x, y]);
  }
  return { x, y, blocked, path, arrived: x === 2 && y === 1 };
}
const clay = "#8c4c2d",
  sky = "#29578a",
  leaf = "#407660";
const cx = (x: number) => 60 + x * 98,
  cy = (y: number) => 154 - y * 98;
const board = (f: Flight) => {
  const { x, y, path, arrived } = walk(f);
  return (
    box(8, 4, 300, 202, "#74a468", 21, "#365f4e") +
    dots(6, (i) =>
      box(
        cx(i % 3) - 46,
        cy(Math.floor(i / 3)) - 46,
        92,
        92,
        i % 2 === 0 ? "#e4edb8" : "#d4e698",
        14,
        leaf,
      ),
    ) +
    path
      .slice(0, -1)
      .map(([u, v], i) =>
        dots(3, (j) => {
          const t = j * 0.25;
          return disk(
            cx(u + (path[i + 1][0] - u) * t),
            cy(v + (path[i + 1][1] - v) * t),
            5,
            teal,
          );
        }),
      )
      .join("") +
    (arrived
      ? disk(256, 56, 43, "#fff3be", gold, 4) +
        bird(241, 60, 0.79) +
        apple(282, 49, 0.49)
      : apple(256, 56, 0.98) + bird(cx(x), cy(y), 1.06))
  );
};
const arrow = (direction: number, s = 1) =>
  `<g transform="rotate(${direction === 1 ? -90 : 0}) scale(${s})">` +
  line("M-28 0H27L4-22M27 0 4 22", direction === 1 ? sky : teal, 12) +
  "</g>";
const playIcon = `<path d="M-17-28Q-17-34-10-30L32-4Q39 0 32 5L-10 31Q-17 35-17 28Z" fill="${cream}" stroke="${ink}" stroke-width="4"/>`;
const undoIcon = line(
  "M-28-8H8a20 20 0 0 1 0 40H-5M-10-26-28-8-10 10",
  clay,
  9,
);
const key = (x: number, y: number, icon: string, fill = "#fffef4") =>
  at(
    x,
    y,
    box(-51, -46, 102, 100, "#c68c50", 22, ink) +
      box(-51, -52, 102, 100, fill, 22, ink) +
      icon,
  );
const rightKey = key(390, 83, arrow(0)),
  upKey = key(528, 83, arrow(1)),
  playKey = key(528, 236, playIcon, teal),
  undoKey = key(390, 236, undoIcon);
const right = hit(390, 83, "Sağa git", "", 116, 116),
  up = hit(528, 83, "Yukarı git", "", 116, 116),
  play = hit(528, 236, "Çalıştır", "", 116, 116),
  undo = hit(390, 236, "Son oku geri al", "", 116, 116);

function strip({ program, ran }: Flight, blocked = -1) {
  return dots(3, (i) =>
    at(
      cx(i),
      263,
      (i >= program.length
        ? `<rect x="-43" y="-43" width="86" height="86" rx="14" fill="#fffaf0" stroke="#92703d" stroke-width="3" stroke-dasharray="6 6"/>`
        : box(
            -43,
            -43,
            86,
            86,
            blocked === i
              ? "#ffdfd0"
              : blocked < 0 && ran === i + 1
                ? "#ffdb78"
                : "#fffef4",
            14,
            ink,
          ) + arrow(program[i], 0.91)) +
        (i === blocked ? disk(0, 0, 46, "none", "#a53416", 6) : ""),
    ),
  );
}
const before = board({ program: [], ran: -1 }),
  one = board({ program: [0], ran: 1 }),
  two = board({ program: [0, 1], ran: 2 }),
  goal = board({ program: [0, 1, 0], ran: 3 });
export const intro: Step[] = [
  {
    say: "Okun sivri ucu sağa bakıyor. Oka dokun, kuş sağa uçsun.",
    art: before + rightKey,
    targets: [right],
  },
  {
    say: "Kuş bir kare sağa gitti. Şimdi yukarı bakan oka dokun.",
    art: one + upKey,
    targets: [up],
  },
  {
    say: "Bir kare yukarı çıktı. Hangi ok kuşu elmaya götürür?",
    art: two + rightKey + upKey,
    targets: [
      right,
      { ...up, miss: "Yukarıda başka kare yok. Elma kuşun yanında." },
    ],
    solo: true,
  },
  {
    say: "Bu kez ok aşağıda bekliyor. Kuşun oku izlemesi için üçgene dokun.",
    art:
      two +
      at(60, 263, box(-43, -43, 86, 86, "#fffef4", 14, ink) + arrow(0, 0.91)) +
      playKey,
    targets: [play],
  },
  {
    say: "Elmayı buldu! Kuşa dokun. Bu kez yolu baştan sen tarif et.",
    art: goal,
    targets: [hit(256, 56, "Elmayı bulan kuş", "", 106, 106)],
  },
];
const phrases = {
  first: "Kuş elmaya gidecek. İlk oku sen seç.",
  second: "Ok altta bekliyor. Kuş sonra nereye gitsin? Bir ok daha seç.",
  third: "Son bir boş yer kaldı. Kuşun son adımını seç.",
  run: "Bu ok sırası senin programın. Üçgene dokun, kuş sırayla uçsun.",
  wait: "Kuş okları izliyor.",
  up: "Daha yukarıda kare yok. Çember içindeki oka dokun, yönü değişsin.",
  right: "Daha sağda kare yok. Çember içindeki oka dokun, yönü değişsin.",
  success: "Kuş elmaya ulaştı! Verdiğin komutları sırayla yaptı.",
};
export const flightPhrases: string[] = Object.values(phrases);

type Choice = { target: Target; next: Flight };
function choices(f: Flight): Choice[] {
  const { program, ran } = f;
  const { blocked, arrived } = walk(f);
  if (arrived) return [];
  if (ran >= 0 && ran < 3)
    return [
      {
        target: hit(cx(program.length - 1), 263, "Uçuş sürüyor", phrases.wait),
        next: f,
      },
    ];
  const remove = {
    target: undo,
    next: { program: program.slice(0, -1), ran: -1 },
  };
  if (program.length < 3) {
    const add = [right, up].map((target, dir) => ({
      target,
      next: { program: [...program, dir], ran: -1 },
    }));
    return program.length ? [...add, remove] : add;
  }
  const change = program.map((dir, i) => ({
    target: hit(
      cx(i),
      263,
      ["İlk", "Ortadaki", "Son"][i] +
        " oku " +
        (dir === 0 ? "yukarı" : "sağa") +
        " çevir",
      "",
      98,
      100,
    ),
    next: { program: program.map((v, j) => (i === j ? 1 - v : v)), ran: -1 },
  }));
  return blocked >= 0
    ? [change[blocked], remove]
    : [{ target: play, next: { program, ran: 0 } }, remove, ...change];
}
export function flight(f: Flight): Step {
  const { program, ran } = f;
  const { arrived, blocked } = walk(f);
  const running = ran >= 0 && ran < 3,
    failed = ran === 3 && !arrived;
  const say = arrived
    ? phrases.success
    : running
      ? phrases.wait
      : failed
        ? program[blocked] === 1
          ? phrases.up
          : phrases.right
        : [phrases.first, phrases.second, phrases.third, phrases.run][
            program.length
          ];
  const controls =
    running || arrived
      ? ""
      : (program.length ? undoKey : "") +
        (failed ? "" : program.length === 3 ? playKey : rightKey + upKey);
  return {
    say,
    art: board(f) + strip(f, blocked) + controls,
    targets: choices(f).map((c) => c.target),
    solo: running || (ran < 0 && program.length < 3),
  };
}
export function fly(f: Flight, index: number): Flight {
  if (index === -1)
    return f.ran >= 0 && f.ran < 3 ? { ...f, ran: f.ran + 1 } : f;
  return choices(f)[index]?.next ?? f;
}
