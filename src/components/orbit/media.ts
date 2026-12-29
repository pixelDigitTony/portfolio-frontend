type BrowserHints = Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
const browser = navigator as BrowserHints;
export const saveData = () => !!browser.connection?.saveData;
export const compact = () =>
  matchMedia('(max-width:760px)').matches || saveData() || (browser.deviceMemory ?? 8) <= 2;
export const clamp = (n: number) => Math.max(0, Math.min(1, n));
