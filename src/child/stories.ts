import { flight, intro, flightPhrases } from "./flight";
import { change } from "./change";
import { market } from "./market";
import { wheels } from "./wheels";
import { light } from "./light";
import type { Stories } from "./kit";
import { touch } from "./touch";
import { counts } from "./counts";
import { orders } from "./orders";
import { memory } from "./memory";
import { math } from "./math";
import { computer } from "./computer";
export const stories: Stories = {
  ...touch,
  ...counts,
  ...orders,
  ...memory,
  ...math,
  ...market,
  ...change,
  ...wheels,
  ...light,
  ...computer,
  469: {
    title: "Kuşa yol göster",
    steps: [...intro, flight({ program: [], ran: -1 })],
  },
};
export const storyIds = Object.keys(stories)
  .map(Number)
  .sort((a, b) => a - b);
export const phrases = (id: number) => [
  ...new Set([
    ...stories[id].steps.flatMap((s) => [
      s.say,
      ...s.targets.map((t) => t.miss).filter(Boolean),
    ]),
    ...(id === 469 ? flightPhrases : []),
  ]),
];
