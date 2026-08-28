#!/usr/bin/env node
/**
 * SIMAI — kontrola kontrastu
 *
 * Overuje každý farebný pár, ktorý značka reálne používa, proti WCAG 2.1.
 * Spusti:  node simai-brand/brand/contrast-check.mjs
 *
 * Zámerne tu sú aj páry, ktoré NEMAJÚ prejsť (Signál na malom texte).
 * Sú označené `must: 'fail'` — ak by raz prešli, znamená to, že sa zmenila
 * paleta a treba prepísať pravidlo v tokens.css, nie naopak.
 */

const C = {
  obsidian:     '#050609',
  uhol:         '#101218',
  sklo:         '#4D5874',
  lad:          '#9CAFDA',
  sampanske:    '#AB9D95',
  piesok:       '#ECE3DE',
  bronz:        '#5C5045',
  signal:       '#505FF8',
  signalJasny:  '#6C81FF',
  biela:        '#FEFEFE',
  textSlaby:    '#7C8AA8',
  akcentSvetly: '#3B47D6',
  povrchSvetly: '#F7F2EE',
  textSvetly:   '#17181D',
  tlmenySvetly: '#4A4F5E',
  slabySvetly:  '#5E6473',
};

const srgb = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
};

const luminance = (hex) => {
  const [r, g, b] = srgb(hex).map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const ratio = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

/** need: 4.5 = bežný text · 3 = veľký text (≥24px) a UI prvky */
const PARY = [
  // --- Tmavý režim: text -------------------------------------------------
  ['Biela na Obsidiáne',            C.biela,        C.obsidian, 4.5, 'pass'],
  ['Biela na Uhlí',                 C.biela,        C.uhol,     4.5, 'pass'],
  ['Ľad na Obsidiáne (sekundárny)', C.lad,          C.obsidian, 4.5, 'pass'],
  ['Ľad na Uhlí',                   C.lad,          C.uhol,     4.5, 'pass'],
  ['Text slabý na Obsidiáne',       C.textSlaby,    C.obsidian, 4.5, 'pass'],
  ['Šampanské na Obsidiáne',        C.sampanske,    C.obsidian, 4.5, 'pass'],
  ['Šampanské na Uhlí',             C.sampanske,    C.uhol,     4.5, 'pass'],

  // --- Tmavý režim: akcent ------------------------------------------------
  ['Signál na Obsidiáne — MALÝ text', C.signal,     C.obsidian, 4.5, 'fail',
    'Signál nepatrí na malý text — použi --akcent-text'],
  ['Signál na Obsidiáne — veľký/UI',  C.signal,     C.obsidian, 3,   'pass'],
  ['Signál jasný na Obsidiáne',       C.signalJasny, C.obsidian, 4.5, 'pass'],
  ['Signál jasný na Uhlí',            C.signalJasny, C.uhol,     4.5, 'pass'],
  ['Biela na Signále (tlačidlo)',     C.biela,      C.signal,   4.5, 'pass'],

  // --- Tmavý režim: fokus --------------------------------------------------
  // Jediný okrajový token, ktorý musí držať kontrast. Dekoratívne vlásočnice
  // (--okraj*) sa zámerne netestujú — WCAG ich nepokrýva a kompozitne dávajú
  // 1.2–2.4:1. Preto nesmú byť jediným označením stavu prvku.
  ['Fokusový prstenec na Obsidiáne', C.lad,         C.obsidian, 3,   'pass'],
  ['Fokusový prstenec na Uhlí',      C.lad,         C.uhol,     3,   'pass'],
  // Ľad priamo NA Signále dá len 2.21:1 — preto sa prstenec nikdy nekreslí
  // na výplň tlačidla. `outline-offset: 3px` ho posunie mimo prvku, takže
  // kontrastuje voči pozadiu stránky (9.22:1 vyššie). Odsadenie nie je
  // kozmetika, je to podmienka prístupnosti.
  ['Ľad na Signále — preto offset',  C.lad,         C.signal,   3,   'fail',
    'preto sa prstenec kreslí mimo prvku (outline-offset)'],

  // --- Svetlý režim ------------------------------------------------------
  ['Text na Piesku',                C.textSvetly,   C.piesok,       4.5, 'pass'],
  ['Text tlmený na Piesku',         C.tlmenySvetly, C.piesok,       4.5, 'pass'],
  ['Text slabý na Piesku',          C.slabySvetly,  C.piesok,       4.5, 'pass'],
  ['Akcent svetlý na Piesku',       C.akcentSvetly, C.piesok,       4.5, 'pass'],
  ['Akcent svetlý na povrchu',      C.akcentSvetly, C.povrchSvetly, 4.5, 'pass'],
  ['Bronz na Piesku',               C.bronz,        C.piesok,       4.5, 'pass'],
  ['Biela na Akcente svetlom',      C.biela,        C.akcentSvetly, 4.5, 'pass'],
];

let zlyhalo = 0;
const sirka = Math.max(...PARY.map((p) => p[0].length));

console.log('\n  SIMAI — kontrola kontrastu (WCAG 2.1)\n');

for (const [nazov, fg, bg, need, must, dovod] of PARY) {
  const r = ratio(fg, bg);
  const presiel = r >= need;
  const ok = must === 'pass' ? presiel : !presiel;
  if (!ok) zlyhalo++;

  const znak = ok ? '✓' : '✗';
  const pozn =
    must === 'fail'
      ? presiel
        ? '  ⚠ malo NEPREJSŤ — paleta sa zmenila, prepíš pravidlo v tokens.css'
        : `  (správne neprejde — ${dovod})`
      : presiel
        ? ''
        : '  ⚠ POD LIMITOM';

  console.log(
    `  ${znak}  ${nazov.padEnd(sirka)}  ${r.toFixed(2).padStart(5)}:1  ` +
    `(min ${need})${pozn}`
  );
}

console.log(
  zlyhalo === 0
    ? `\n  Všetkých ${PARY.length} párov sedí s pravidlami v tokens.css.\n`
    : `\n  ${zlyhalo} z ${PARY.length} párov nesedí — pozri ⚠ vyššie.\n`
);

process.exit(zlyhalo === 0 ? 0 : 1);
