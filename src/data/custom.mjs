// Four branded fan-cap programs (NFL / NBA / MLB / NHL).
// These are contract-manufacturing pages: production runs only from marks the
// buyer is licensed to use. We never draw league or team logos in our artwork.

const art = (o) => ({
  shape: 'baseball',
  crown: '#1b2a44',
  brim: '#1b2a44',
  accent: '#f4f1e8',
  stitch: '#c3a97e',
  bg: '#efe8d7',
  mark: 'YOUR LOGO',
  ...o,
});

const COMMON_SPECS = [
  ['Minimum', '10 pcs per style, colour and logo. Sizes can be mixed inside the lot.'],
  ['Pricing', '10–49 pcs at 1.25×, 50–99 pcs standard, 100–499 pcs −5%, 500–999 pcs −14%, 1,000+ −22%.'],
  ['Sampling', 'USD 30 per style, physical sample in 2–4 days, credited back at 200 pcs.'],
  ['Production', '12–18 days after proof approval, plus 8–12 days DDP air to the US West.'],
  ['Payment', '30% deposit to start, 70% balance before shipment.'],
  ['Artwork', 'AI, EPS, PDF or 300 dpi PNG from your licensed style guide.'],
];

const DISCLAIMER =
  'We are a contract manufacturer and are not affiliated with, endorsed by or licensed by the NFL, NBA, MLB, NHL or any team. Production runs only from artwork the buyer is licensed to use, confirmed in writing before sampling.';

const league = (code, colours, intro, faqs, related) => ({
  slug: `${code}-baseball-caps`,
  parent: 'branded-fan-caps',
  name: `${code.toUpperCase()} Baseball Caps`,
  short: `${code.toUpperCase()} fan caps`,
  eyebrow: 'Branded fan caps',
  serp: `${code.toUpperCase()} Baseball Caps — Fan Cap Program, 10 Pcs Min`,
  desc: `Custom ${code.toUpperCase()} baseball caps for licensed buyers: 6-panel build, OSFM 55–61 cm, 10 pcs minimum, samples in 2–4 days, DDP delivery to the US.`,
  tagline: `The ${code.toUpperCase()} fan-cap build, produced to your licensed artwork.`,
  answer: `${code.toUpperCase()} baseball caps are built on our standard 6-panel crown, OSFM 55–61 cm, from 10 pcs per style. A physical sample takes 2–4 days at USD 30 and bulk production runs 12–18 days after proof approval. Production is for licensed buyers only.`,
  intro,
  specs: [
    ['Build', '6-panel structured crown, 9.5 cm front height, curved 7 cm visor'],
    ['Fabric', 'Cotton twill 260–280 gsm; poly twill or wool blend on request'],
    ['Closure', 'Metal buckle, hook-and-loop or plastic snap'],
    ['Sizes', 'OSFM 55–61 cm, plus Custom Size'],
    ['Colours', 'Black, White, Navy, Charcoal, Light Grey, Khaki / Tan, Olive, Royal Blue, Red, or Pantone'],
    ...COMMON_SPECS,
  ],
  features: [
    {
      t: 'Built to a licensed style guide',
      d: 'We work from the artwork pack your licensor approved: Pantone references, crest placement and stitch direction. Nothing is redrawn by guesswork.',
    },
    {
      t: 'Fan-retail sizing',
      d: 'OSFM 55–61 cm with an adjustable closure covers most adult buyers, and a Custom Size block is available for youth or fitted programs.',
    },
    {
      t: 'Event and season reorders',
      d: 'Crest files and colour references stay on record, so a playoff or new-season reorder is a repeat order rather than a new project.',
    },
  ],
  decoration: ['Flat embroidery', '3D puff', 'Chenille patch', 'Woven patch', 'Heat-sealed twill appliqué'],
  bestFor: 'Licensed fan retail, team stores, event and season drops',
  sizeKey: 'branded',
  base: 4.8,
  art: art(colours),
  faqs,
  disclaimer: DISCLAIMER,
  related,
});

export const BRANDED = [
  league(
    'nfl',
    { crown: '#1b2a44', brim: '#1b2a44', accent: '#c3a97e', stitch: '#8a9bb5', bg: '#efe8d7' },
    [
      'NFL fan caps are the largest single program we quote. The build is our structured 6-panel with a 9.5 cm front height, which takes a crest up to 12 cm wide without distortion, plus an embroidered side hit and a rear wordmark if your style guide calls for one.',
      'Licensed buyers typically order in colour blocks per team: a dark ground for away, a light ground for home. We run them as separate 10-pc lots and pack each colourway with its own carton label so a team store can distribute without re-sorting.',
    ],
    [
      { q: 'Can you produce NFL team marks?', a: 'Only for buyers who hold a licence or written authorisation, confirmed before sampling. We are not affiliated with the NFL and do not sell official merchandise ourselves.' },
      { q: 'How many colourways can one order include?', a: 'Each colourway is its own 10-pc minimum, and they ship together in one carton with one invoice.' },
      { q: 'Can the crest be embroidered or patched?', a: 'Both. Flat embroidery suits a clean wordmark; chenille or a woven patch suits a multi-colour crest. We quote both from your artwork.' },
    ],
    ['nba-baseball-caps', 'mlb-baseball-caps', 'nhl-baseball-caps']
  ),
  league(
    'nba',
    { crown: '#17191d', brim: '#17191d', accent: '#b4262c', stitch: '#8f8f8f', bg: '#e9e2d2' },
    [
      'NBA fan caps lean on bold colour blocking and a large crest. Our structured 6-panel holds a 3D puff or chenille crest without the crown collapsing, which is the usual failure point on a cheap build.',
      'Streetwear-led buyers often want a flat visor and a higher crown; team-store buyers want a curved visor and a lower profile. Both are pattern options on the same 10-pc minimum.',
    ],
    [
      { q: 'Can you produce NBA team marks?', a: 'Only for buyers who hold a licence or written authorisation, confirmed before sampling. We are not affiliated with the NBA and do not sell official merchandise ourselves.' },
      { q: 'Can we mix curved and flat visors?', a: 'Yes — each is its own 10-pc lot. They ship together and the carton labels separate them.' },
      { q: 'Which decoration suits a large crest?', a: 'Chenille or a woven patch for multi-colour crests, 3D puff for a single bold shape. We quote both from the same artwork.' },
    ],
    ['nfl-baseball-caps', 'mlb-baseball-caps', 'nhl-baseball-caps']
  ),
  league(
    'mlb',
    { crown: '#1b2a44', brim: '#1b2a44', accent: '#b4262c', stitch: '#c9cac6', bg: '#f2ece0' },
    [
      'MLB programs are the most detail-sensitive: small lettering inside a crest, tight registration between two colours, and a cap silhouette fans recognise instantly.',
      'Below about 4 cm of crest width, embroidery cannot resolve fine lettering, so we usually quote a woven patch for the front and flat embroidery for the side. That combination keeps the detail and the price.',
    ],
    [
      { q: 'Can you produce MLB team marks?', a: 'Only for buyers who hold a licence or written authorisation, confirmed before sampling. We are not affiliated with MLB and do not sell official merchandise ourselves.' },
      { q: 'Will fine lettering survive embroidery?', a: 'Below roughly 4 cm of crest width, fine lettering blurs. We recommend a woven patch for the front and flat embroidery for side hits.' },
      { q: 'Do you offer the classic low-profile crown?', a: 'Yes — the 9.5 cm structured crown is standard, and a lower 9 cm block is available as a pattern option.' },
    ],
    ['nfl-baseball-caps', 'nba-baseball-caps', 'nhl-baseball-caps']
  ),
  league(
    'nhl',
    { crown: '#17191d', brim: '#17191d', accent: '#1f4fa3', stitch: '#8f8f8f', bg: '#efe8d7' },
    [
      'NHL fan caps are usually a winter-weighted build: wool blend or heavy brushed twill, with a tonal crest and a knit or woven trim. The cap has to feel substantial in the hand.',
      'We keep wool blend and melton on the shelf for this program, and we quote a knit cuff or a tonal embroidered back mark as the usual finishing details.',
    ],
    [
      { q: 'Can you produce NHL team marks?', a: 'Only for buyers who hold a licence or written authorisation, confirmed before sampling. We are not affiliated with the NHL and do not sell official merchandise ourselves.' },
      { q: 'Is a wool-blend crown available?', a: 'Yes — 60/40 wool blend or melton, usually about 8–12% above cotton twill depending on colour.' },
      { q: 'Can you add a knit cuff or pom?', a: 'A knit cuff is available on this build; a pom would be a different construction and we would quote it separately.' },
    ],
    ['nfl-baseball-caps', 'nba-baseball-caps', 'mlb-baseball-caps']
  ),
];
