/** So nah am linken Rand muss der Finger beginnen, und so weit muss er für „zurück“ kommen (Pixel). */
export const RAND = 28;
export const WEIT = 60;

/** Als App vom Home-Bildschirm auf iPhone oder iPad. iPads melden sich als Mac, haben aber Touch. */
export function istIosApp(): boolean {
  const n = navigator as Navigator & { standalone?: boolean };
  return n.standalone === true && (/iPhone|iPad|iPod/.test(n.userAgent) || (/Mac/.test(n.userAgent) && n.maxTouchPoints > 1));
}

/** Was der Finger gerade macht: noch unklar, scrollt er oder wischt er nach rechts? */
export function richtung(dx: number, dy: number): 'offen' | 'scrollen' | 'wischen' {
  if (Math.hypot(dx, dy) < 8) return 'offen';
  return dx > Math.abs(dy) ? 'wischen' : 'scrollen';
}

/**
 * Zurückwischen vom linken Rand, ohne auf die Animation von Safari zu warten.
 * `zeige` bekommt den Fortschritt von 0 bis 1, `null` = Geste vorbei.
 */
export function randWischen({ kann, zeige, zurueck }: { kann: () => boolean; zeige: (weit: number | null) => void; zurueck: () => void }): () => void {
  let start: { x: number; y: number; wischt: boolean } | null = null;
  let weg = 0;
  const ende = () => {
    if (start?.wischt) zeige(null);
    start = null;
    weg = 0;
  };
  const runter = (e: TouchEvent) => {
    const t = e.touches[0];
    if (e.touches.length > 1) { ende(); return; }
    if (t.clientX > RAND || !kann()) return;
    start = { x: t.clientX, y: t.clientY, wischt: false };
    // Sonst blättert dasselbe Wischen im Training zusätzlich zur vorigen Übung
    e.stopPropagation();
  };
  const bewegt = (e: TouchEvent) => {
    if (!start) return;
    const t = e.touches[0];
    const dx = t.clientX - start.x;
    if (!start.wischt) {
      const r = richtung(dx, t.clientY - start.y);
      if (r === 'scrollen') start = null;
      if (r !== 'wischen' || !start) return;
      start.wischt = true;
    }
    if (e.cancelable) e.preventDefault();
    weg = dx;
    zeige(Math.max(0, Math.min(1, dx / WEIT)));
  };
  const hoch = () => {
    const genug = !!start?.wischt && weg >= WEIT;
    ende();
    if (genug) zurueck();
  };
  // In der Capture-Phase am Fenster: vor allen Wischgesten der Seiten
  const o = { capture: true, passive: false };
  window.addEventListener('touchstart', runter, o);
  window.addEventListener('touchmove', bewegt, o);
  window.addEventListener('touchend', hoch, o);
  window.addEventListener('touchcancel', ende, o);
  return () => {
    window.removeEventListener('touchstart', runter, o);
    window.removeEventListener('touchmove', bewegt, o);
    window.removeEventListener('touchend', hoch, o);
    window.removeEventListener('touchcancel', ende, o);
  };
}
