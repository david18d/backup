import { describe, expect, it } from 'vitest';
import { sichtbaresAussehen } from './aussehen';

describe('Aussehen', () => {
  it('ohne Auswahl bleibt alles wie bisher', () => {
    expect(sichtbaresAussehen({}, true)).toEqual({ design: 'warm', farbe: 'orange' });
  });
  it('„Automatisch“ folgt dem Gerät', () => {
    expect(sichtbaresAussehen({ design: 'auto', farbe: 'blau' }, true)).toEqual({ design: 'dunkel', farbe: 'blau' });
    expect(sichtbaresAussehen({ design: 'auto' }, false).design).toBe('warm');
  });
  it('feste Auswahl gilt unabhängig vom Gerät, Unbekanntes wird zum Standard', () => {
    expect(sichtbaresAussehen({ design: 'schlicht', farbe: 'beere' }, true)).toEqual({ design: 'schlicht', farbe: 'beere' });
    expect(sichtbaresAussehen({ design: 'x', farbe: 'y' } as never, false)).toEqual({ design: 'warm', farbe: 'orange' });
  });
});
