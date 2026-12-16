import type { Locator } from '@playwright/test';

/** True when another element is what the user would hit at the element's centre. */
export function isCovered(locator: Locator): Promise<boolean> {
  return locator.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return top !== null && top !== el && !el.contains(top);
  });
}
