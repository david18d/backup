import { describe, expect, it } from 'vitest';
import { richtung } from './randwischen';

describe('Zurückwischen', () => {
  it('unterscheidet Wischen, Scrollen und Zittern', () => {
    expect(richtung(4, 3)).toBe('offen');
    expect(richtung(30, 10)).toBe('wischen');
    expect(richtung(10, 30)).toBe('scrollen');
    expect(richtung(10, -30)).toBe('scrollen');
    expect(richtung(-30, 0)).toBe('scrollen');
  });
});
