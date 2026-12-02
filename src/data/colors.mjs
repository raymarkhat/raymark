// Colour and size systems. Both are shared by every style page, the quote
// builder, the colour guide and the size guide, so the options never drift.

export const COLORS = [
  { id: 'black', name: 'Black', hex: '#17191d', pantone: '19-4005 TCX', light: false },
  { id: 'white', name: 'White', hex: '#f4f1e8', pantone: '11-0601 TCX', light: true },
  { id: 'navy', name: 'Navy', hex: '#1b2a44', pantone: '19-4025 TCX', light: false },
  { id: 'charcoal', name: 'Charcoal', hex: '#3c3f42', pantone: '19-3906 TCX', light: false },
  { id: 'light-grey', name: 'Light Grey', hex: '#c9cac6', pantone: '14-4102 TCX', light: true },
  { id: 'khaki', name: 'Khaki / Tan', hex: '#c3a97e', pantone: '15-1216 TCX', light: true },
  { id: 'olive', name: 'Olive / Army', hex: '#4f5541', pantone: '18-0625 TCX', light: false },
  { id: 'royal', name: 'Royal Blue', hex: '#1f4fa3', pantone: '19-3955 TCX', light: false },
  { id: 'red', name: 'Red', hex: '#b4262c', pantone: '18-1664 TCX', light: false },
  {
    id: 'custom',
    name: 'Custom Color',
    hex: 'linear-gradient(135deg,#b4262c 0 25%,#c3a97e 25% 50%,#1f4fa3 50% 75%,#4f5541 75% 100%)',
    pantone: 'Any TCX / PMS code',
    light: false,
    custom: true,
    note: 'Lab-dip on your Pantone or TCX reference, usually inside the sample lead time.',
  },
];

export const colorByName = Object.fromEntries(COLORS.map((c) => [c.name, c]));

// ---------------------------------------------------------------------------
// Size sets, keyed by the style that uses them. Every set ends with Custom Size.
// ---------------------------------------------------------------------------
const custom = (hint) => ({
  label: 'Custom Size',
  cm: 'Your spec',
  note: hint || 'Send a head circumference range, an existing cap that fits, or a full size grading sheet.',
  custom: true,
});

export const SIZE_SETS = {
  classic: {
    summary: 'OSFM 55–61 cm, metal buckle or hook-and-loop adjuster',
    rows: [{ label: 'OSFM', cm: '55–61 cm', note: 'One size, adjustable — metal buckle or hook-and-loop strap' }, custom()],
  },
  dad: {
    summary: 'OSFM 55–61 cm, hook-and-loop adjuster',
    rows: [{ label: 'OSFM', cm: '55–61 cm', note: 'One size, soft unstructured crown, hook-and-loop strap' }, custom()],
  },
  fitted: {
    summary: 'XS–XXXXL, eight fixed sizes, no adjuster',
    rows: [
      { label: 'XS', cm: '54.9 cm', note: 'Fitted, no adjuster' },
      { label: 'S', cm: '55.8 cm', note: 'Fitted, no adjuster' },
      { label: 'M', cm: '56.8 cm', note: 'Fitted, no adjuster' },
      { label: 'L', cm: '57.7 cm', note: 'Fitted, no adjuster' },
      { label: 'XL', cm: '59.6 cm', note: 'Fitted, no adjuster' },
      { label: 'XXL', cm: '60.6 cm', note: 'Fitted, no adjuster' },
      { label: 'XXXL', cm: '61.5 cm', note: 'Fitted, no adjuster' },
      { label: 'XXXXL', cm: '63.5 cm', note: 'Fitted, no adjuster' },
      custom('Sizes can be graded up or down from this block in 0.5 cm steps.'),
    ],
  },
  snapback: {
    summary: 'OSFM 55–61 cm, plastic snapback closure',
    rows: [{ label: 'OSFM', cm: '55–61 cm', note: 'Flat visor, plastic snap closure, 7 positions' }, custom()],
  },
  trucker: {
    summary: 'OSFM 55–61 cm, metal buckle or plastic snap',
    rows: [
      { label: 'OSFM', cm: '55–61 cm', note: 'Metal buckle or plastic snap, your choice' },
      custom(),
    ],
  },
  golf: {
    summary: 'OSFM 55–61 cm, hook-and-loop adjuster',
    rows: [{ label: 'OSFM', cm: '55–61 cm', note: 'Lightweight performance crown, hook-and-loop strap' }, custom()],
  },
  visor: {
    summary: 'OSFM 55–61 cm, hook-and-loop adjuster',
    rows: [{ label: 'OSFM', cm: '55–61 cm', note: 'Open crown, hook-and-loop strap' }, custom()],
  },
  running: {
    summary: 'OSFM 54–60 cm, hook-and-loop adjuster',
    rows: [{ label: 'OSFM', cm: '54–60 cm', note: 'Race fit, hook-and-loop strap, packable' }, custom()],
  },
  bucket: {
    summary: 'OSFM 55–60 cm',
    rows: [{ label: 'OSFM', cm: '55–60 cm', note: 'Unstructured, no adjuster required' }, custom()],
  },
  wideBucket: {
    summary: 'OSFM 55–61 cm',
    rows: [{ label: 'OSFM', cm: '55–61 cm', note: 'Wide brim, internal drawcord' }, custom()],
  },
  beret: {
    summary: 'OSFM 54–59 cm, hidden internal adjuster',
    rows: [{ label: 'OSFM', cm: '54–59 cm', note: 'Hidden internal adjuster band' }, custom()],
  },
  cowboy: {
    summary: 'S–XL, four sizes',
    rows: [
      { label: 'S', cm: '54–55 cm', note: 'Shaped crown, internal band' },
      { label: 'M', cm: '56–57 cm', note: 'Shaped crown, internal band' },
      { label: 'L', cm: '58–59 cm', note: 'Shaped crown, internal band' },
      { label: 'XL', cm: '60–61 cm', note: 'Shaped crown, internal band' },
      custom('Brim width and crown height can be adjusted on custom runs.'),
    ],
  },
  kidsCap: {
    summary: 'Three kids blocks, 2–12 years',
    rows: [
      { label: '2–4 Y', cm: '47–51 cm', note: 'Hook-and-loop strap' },
      { label: '4–7 Y', cm: '48–56 cm', note: 'Hook-and-loop strap' },
      { label: '7–12 Y', cm: '52–58 cm', note: 'Hook-and-loop strap' },
      custom('Youth sizes can be graded from a fit sample you already sell.'),
    ],
  },
  kidsBucket: {
    summary: 'Three kids blocks, 2–12 years',
    rows: [
      { label: '2–4 Y', cm: '47–51 cm', note: 'Chin strap optional' },
      { label: '4–7 Y', cm: '49–55 cm', note: 'Chin strap optional' },
      { label: '7–12 Y', cm: '52–58 cm', note: 'Chin strap optional' },
      custom(),
    ],
  },
  baby: {
    summary: 'OSFM 43–49 cm, 6–24 months',
    rows: [{ label: '6–24 M', cm: '43–49 cm', note: 'Soft brim, chin strap with breakaway clip' }, custom()],
  },
  any: {
    summary: 'Built to your size sheet',
    rows: [custom('Any shape can be graded to your measurement sheet, including half-centimetre steps.')],
  },
};

/** Rows for a style, with the Custom Size option always last. */
export function sizesFor(key) {
  const set = SIZE_SETS[key] || SIZE_SETS.any;
  return set.rows;
}
