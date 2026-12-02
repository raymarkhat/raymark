// Colour and size systems, rebuilt from 帽子类目-颜色-尺寸.doc (2026-12).
// Every style ends with a Custom Size option.

export const COLORS = [
  { id: 'black', name: 'Black', hex: '#17191d', pantone: '19-4005 TCX', light: false },
  { id: 'white', name: 'White', hex: '#f4f1e8', pantone: '11-0601 TCX', light: true },
  { id: 'navy', name: 'Navy', hex: '#1b2a44', pantone: '19-4025 TCX', light: false },
  { id: 'charcoal', name: 'Charcoal', hex: '#3c3f42', pantone: '19-3906 TCX', light: false },
  { id: 'light-grey', name: 'Light Grey', hex: '#c9cac6', pantone: '14-4102 TCX', light: true },
  { id: 'khaki', name: 'Khaki / Tan', hex: '#c3a97e', pantone: '15-1216 TCX', light: true },
  { id: 'olive', name: 'Olive / Army Green', hex: '#4f5541', pantone: '18-0625 TCX', light: false },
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
// Size sets exactly as specified in the source document. Closure hardware is
// documented in each product's specification, not in the size table.
// ---------------------------------------------------------------------------
const custom = (hint) => ({
  label: 'Custom Size',
  cm: 'Your spec',
  note: hint || 'Send a head circumference range, an existing cap that fits, or a full size grading sheet.',
  custom: true,
});

const osfm = (range) => [{ label: 'OSFM', cm: range }];

export const SIZE_SETS = {
  classic: {
    summary: 'OSFM 55–61 cm',
    rows: [...osfm('55–61 cm'), custom()],
  },
  dad: {
    summary: 'OSFM 55–61 cm',
    rows: [...osfm('55–61 cm'), custom()],
  },
  snapback: {
    summary: 'OSFM 55–61 cm',
    rows: [...osfm('55–61 cm'), custom()],
  },
  trucker: {
    summary: 'OSFM 55–61 cm',
    rows: [...osfm('55–61 cm'), custom()],
  },
  bucket: {
    summary: 'OSFM 55–60 cm',
    rows: [...osfm('55–60 cm'), custom()],
  },
  golf: {
    summary: 'OSFM 55–61 cm',
    rows: [...osfm('55–61 cm'), custom()],
  },
  visor: {
    summary: 'OSFM 55–61 cm',
    rows: [...osfm('55–61 cm'), custom()],
  },
  kidsCap: {
    summary: '47–58 cm, three age blocks',
    rows: [
      { label: '2–4 Y', cm: '47–51 cm' },
      { label: '4–7 Y', cm: '48–56 cm' },
      { label: '7–12 Y', cm: '52–58 cm' },
      custom('Youth sizes can be graded from a fit sample you already sell.'),
    ],
  },
  kidsBucket: {
    summary: '47–58 cm, three age blocks',
    rows: [
      { label: '2–4 Y', cm: '47–51 cm' },
      { label: '4–7 Y', cm: '49–55 cm' },
      { label: '7–12 Y', cm: '52–58 cm' },
      custom('Youth sizes can be graded from a fit sample you already sell.'),
    ],
  },
  baby: {
    summary: 'OSFM 43–49 cm, 6–24 months',
    rows: [{ label: '6–24 M', cm: '43–49 cm' }, custom()],
  },
  branded: {
    summary: 'OSFM 55–61 cm',
    rows: [...osfm('55–61 cm'), custom()],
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
