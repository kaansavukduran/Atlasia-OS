export type Positions = Record<string, string>;
export const pageKey = (page: string) => "atlasia-page-v1:" + page;
const isPage = (key: string) => /^atlasia-page-v1:(?:\d+|terminal)$/.test(key);

export function readPositions(): Positions {
  const positions: Positions = {};
  for (const key of Object.keys(localStorage)) {
    if (isPage(key)) positions[key] = localStorage.getItem(key) ?? "";
  }
  return positions;
}

export function replacePositions(positions: Positions) {
  for (const key of Object.keys(localStorage)) {
    if (isPage(key)) localStorage.removeItem(key);
  }
  for (const [key, value] of Object.entries(positions)) {
    if (isPage(key)) localStorage.setItem(key, value);
  }
}
