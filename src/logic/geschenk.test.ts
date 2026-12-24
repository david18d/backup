import { describe, expect, it } from 'vitest';
import { ansicht } from './geschenk';

describe('Geschenk', () => {
  it('Schleife nur in der installierten App und nur, solange sie zu ist', () => {
    expect(ansicht({ installiert: true, link: false, zu: true })).toBe('paket');
    expect(ansicht({ installiert: true, link: false, zu: false })).toBe('app');
    expect(ansicht({ installiert: false, link: false, zu: true })).toBe('app');
  });
  it('der Geschenk-Link zeigt im Browser die Anleitung, in der App nicht', () => {
    expect(ansicht({ installiert: false, link: true, zu: true })).toBe('anleitung');
    expect(ansicht({ installiert: false, link: true, zu: false })).toBe('anleitung');
    expect(ansicht({ installiert: true, link: true, zu: false })).toBe('app');
  });
});
