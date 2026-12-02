// Long-form guides. These are the GEO workhorses: answer-first, fact-dense,
// with tables an AI answer engine can lift a single row from.

export const GUIDES = [
  {
    slug: 'how-to-order-custom-caps',
    title: 'How to Order Custom Caps',
    serp: 'How to Order Custom Caps — Step-by-Step, 2026 Timeline',
    desc: 'The full custom cap ordering process: artwork, digital proof, USD 30 sample in 2–4 days, 12–18 day bulk production, 30/70 payment and DDP delivery. With a dated timeline.',
    h1: 'How to Order Custom Caps: The Full Process, Step by Step',
    eyebrow: 'Ordering guide',
    updated: '2026-11-30',
    read: 7,
    answer:
      'A custom cap order runs in six steps: send artwork and quantity, approve a digital proof, pay USD 30 for a physical sample (2–4 days), approve the sample, pay 30% to start bulk (12–18 days), then settle the 70% balance before shipment. DDP air to the US West adds 8–12 days.',
    sections: [
      {
        h2: 'The six steps, and what each one costs you in time',
        paras: [
          'Every order we ship follows the same path. The only variable is whether you take a physical sample — and for a first order you should, because it is the cheapest insurance in the process.',
        ],
        table: {
          caption: 'Order timeline for a 100-pc embroidered cap order',
          head: ['Step', 'What happens', 'Who acts', 'Time'],
          rows: [
            ['1. Brief', 'Artwork file, quantity, deadline, target price', 'You', 'Day 0'],
            ['2. Quote + digital proof', 'Priced quote, mockup, fabric and trim options', 'Us', '1 working day'],
            ['3. Sample', 'USD 30 per style, one embroidery setup, express freight', 'Us', '2–4 days'],
            ['4. Sample approval', 'Fit, colour, logo position and stitch density signed off', 'You', 'As fast as you decide'],
            ['5. Bulk production', 'Cutting, embroidery, sewing, QC, packing', 'Us', '12–18 days'],
            ['6. Balance + ship', '70% settled, DDP air or sea booked', 'Both', '8–12 days to US West'],
          ],
        },
      },
      {
        h2: 'What to send with the first message',
        paras: [
          'A brief that answers these five questions gets a firm quote in a day. A brief that says "how much for caps" gets a range, because the answer depends on all five.',
        ],
        bullets: [
          'Artwork: vector (AI, EPS, PDF) or a 300 dpi PNG. A phone photo of a sketch is workable but adds a digitising round.',
          'Quantity per colourway, and whether sizes can be mixed.',
          'The style: 6-panel, dad hat, trucker, bucket — or a photo of a cap you like.',
          'Colour references: Pantone TCX/PMS codes, or "match the navy in our logo".',
          'Your deadline and destination postcode, so freight is in the quote rather than a surprise.',
        ],
      },
      {
        h2: 'Why the physical sample matters more than the digital proof',
        paras: [
          'A digital proof shows layout and colour on a screen. A physical sample shows the stitch density, how the embroidery pulls the panel, whether the crown height suits the logo, and how the fabric looks under daylight. Every dispute we have ever seen started with a buyer approving a digital proof only and expecting the screen colour.',
          'The sample is USD 30 per style. On an order of 200 pcs or more we credit that back, so the sample is effectively free at the point where the risk is real.',
        ],
      },
      {
        h2: 'Payment, shipping and the documents you will receive',
        paras: [
          'We take 30% to start production and 70% before shipment. That is standard for Chinese headwear manufacturing and it is not negotiable on a first order — the deposit buys fabric and embroidery thread before a single cap is cut.',
          'Because we ship DDP, the freight quote includes duties and delivery to your door. You receive a commercial invoice and packing list for your records, but there is no customs bill to settle on arrival.',
        ],
      },
    ],
    faqs: [
      { q: 'How long does a custom cap order take end to end?', a: 'About four to five weeks for a first order: 2–4 days sampling, 12–18 days bulk, 8–12 days DDP air. A repeat order without sampling saves a week.' },
      { q: 'Do I have to pay for a sample?', a: 'Yes, USD 30 per style. It covers one embroidery setup and express freight, and it is credited back on a bulk order of 200 pcs or more.' },
      { q: 'Can I skip the sample to save time?', a: 'You can, and some repeat buyers do. For a first order we advise against it: the sample is where logo position, stitch density and colour are settled.' },
      { q: 'What if the sample is wrong?', a: 'One revision round is included. Send photos and a written note on what to change; the revised sample ships in 2–4 days.' },
    ],
    related: ['custom-cap-moq-guide', 'custom-cap-decoration-guide', 'shipping-and-lead-times'],
  },
  {
    slug: 'custom-cap-moq-guide',
    title: 'Custom Cap MOQ Guide',
    serp: 'Custom Cap MOQ — Why 10 Pcs, and What the 1.25× Means',
    desc: 'How our 10-pc minimum works, why 10–49 pcs carry a 1.25× surcharge, how the quantity tiers price out, and when a 50-pc order is cheaper per unit than a 10-pc one.',
    h1: 'Custom Cap MOQ: 10 Pcs, and Why Short Runs Cost 1.25×',
    eyebrow: 'Pricing guide',
    updated: '2026-11-30',
    read: 6,
    answer:
      'Our minimum is 10 pcs per style, colour and logo. Ten to 49 pcs are priced at 1.25× the 50-pc unit price because cutting, embroidery setup, proofing and packing take the same time on a short run as on a large one. At 50 pcs the multiplier drops to 1.0.',
    sections: [
      {
        h2: 'What the 1.25× actually pays for',
        paras: [
          'Setup does not scale with quantity. A 10-pc order still needs a digitised embroidery file, a proof, a cutting lay, a thread change, a machine setup and individual packing. On a 1,000-pc run those costs are spread over 100 times as many pieces.',
          'The 1.25× is not a penalty, it is the honest way to price a short run. The alternative — a 500-pc minimum — is what most factories do, and it is why small brands end up with 400 caps they cannot sell.',
        ],
        table: {
          caption: 'Indicative unit price for a classic 6-panel with one front embroidery',
          head: ['Quantity', 'Multiplier', 'Unit price', 'Change vs 10 pcs'],
          rows: [
            ['10–49 pcs', '1.25×', '$5.75', '—'],
            ['50–99 pcs', '1.00×', '$4.60', '−20%'],
            ['100–499 pcs', '0.95×', '$4.37', '−24%'],
            ['500–999 pcs', '0.86×', '$3.96', '−31%'],
            ['1,000+ pcs', '0.78×', '$3.59', '−38%'],
          ],
        },
      },
      {
        h2: 'When 50 pcs beats 10 pcs on total spend',
        paras: [
          'Ten caps at $5.75 is $57.50. Fifty caps at $4.60 is $230. You pay 4× more for 5× the product, and the unit cost drops 20%. If you expect to sell through a test drop, the 50-pc tier is almost always the better order — unless the design is genuinely unproven.',
          'The break-even is about 17 pcs: above that, ordering at the 50-pc tier costs less per unit than ordering exactly what you need at the 10-pc tier.',
        ],
      },
      {
        h2: 'How to keep a small order small',
        paras: [
          'The minimum is per style, colour and logo — not per order. That means a 30-pc order can be three 10-pc colourways, or one 10-pc cap plus one 10-pc bucket in the same colour.',
          'What you cannot do is split 10 pcs across two logos. Each logo needs its own file, setup and proof, so each one is its own 10-pc lot.',
        ],
        bullets: [
          'Mix sizes freely inside one 10-pc lot.',
          'Mix styles inside one order — each style is its own lot.',
          'Mix colourways inside one order — each colourway is its own lot.',
          'Do not mix logos inside one lot.',
        ],
      },
      {
        h2: 'The sample fee is part of the maths',
        paras: [
          'Add USD 30 for a physical sample. On a 10-pc order that is $3.00 per cap on top of the unit price — real money. On a 200-pc order it is $0.15 per cap, and we credit it back anyway.',
          'This is why the sample pays for itself at the point where an error would be expensive: once you are past 200 pcs, the fee is refunded, and below 200 pcs the sample is protecting a small order where a remake would wipe out the margin.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I order fewer than 10 caps?', a: 'No. Ten is the floor because below that the setup cost per piece exceeds the cap itself. For a single sample, the USD 30 sample programme is the route.' },
      { q: 'Is the 1.25× negotiable?', a: 'No, but the tier is. Move from 10 to 50 pcs and the multiplier disappears, which is a bigger saving than any discount we would give on a 10-pc order.' },
      { q: 'Does the MOQ apply per colour?', a: 'Yes — per style, colour and logo. A 20-pc order in two colours is two 10-pc lots and is priced as such.' },
      { q: 'Do you charge a setup or tooling fee?', a: 'No. Digitising, proofing and pattern work are inside the sample fee. There is no separate plate, screen or mould charge on embroidery, patches or print.' },
    ],
    related: ['how-to-order-custom-caps', 'pricing', 'custom-cap-decoration-guide'],
  },
  {
    slug: 'custom-cap-decoration-guide',
    title: 'Embroidery vs Print vs Patch',
    serp: 'Embroidery vs Print vs Patch — Which Logo Method Wins',
    desc: 'A side-by-side comparison of flat embroidery, 3D puff, chenille, woven and leather patches, screen print and heat transfer for caps — cost drivers, durability and best use.',
    h1: 'Embroidery vs Print vs Patch: Choosing a Cap Decoration',
    eyebrow: 'Decoration guide',
    updated: '2026-11-30',
    read: 8,
    answer:
      'Flat embroidery is the default for caps: durable, matte and included in the piece price up to 12 thread colours. 3D puff suits one bold shape; chenille suits varsity lettering; woven patches suit fine multi-colour detail; screen print suits large flat coverage on foam-front truckers; leather patches suit premium tonal branding.',
    sections: [
      {
        h2: 'The short answer by artwork type',
        paras: ['Match the method to the artwork rather than to the price. The wrong method is obvious on a finished cap, and a remake costs more than the upgrade would have.'],
        table: {
          caption: 'Decoration methods compared',
          head: ['Method', 'Look', 'Best artwork', 'Durability', 'Cost driver'],
          rows: [
            ['Flat embroidery', 'Matte, slightly raised, textured', 'Wordmarks, 1–12 colours, fine detail', 'Excellent', 'Stitch count'],
            ['3D puff', 'Raised 2–3 mm, dimensional', 'One bold shape, thick letters', 'Good — foam can crease', 'Foam layers + stitch count'],
            ['Chenille', 'Fuzzy, varsity, 1970s', 'Block letters, crests, 2–4 colours', 'Very good', 'Patch area + colour count'],
            ['Woven patch', 'Tight, photographic detail', 'Crests with many colours or small text', 'Very good', 'Patch size + weave density'],
            ['Leather patch', 'Matte, premium, tonal', 'Single-colour debossed logo', 'Excellent', 'Leather grade + laser time'],
            ['Screen print', 'Flat, high contrast, thin ink', 'Large flat graphics, 1–4 colours', 'Good on foam fronts', 'Colours + print area'],
            ['Heat transfer', 'Smooth, photographic', 'Full-colour gradients, small runs', 'Fair — can peel if abused', 'Transfer size + colour'],
          ],
        },
      },
      {
        h2: 'Where each method fails',
        paras: [
          'Flat embroidery fails when the artwork has fine gradients or text under 4 mm — the needle cannot resolve it, and the result looks like a smudge. Convert the artwork to solid shapes first.',
          '3D puff fails on soft, unstructured crowns. Without a buckram backing the foam pulls the fabric and the logo distorts. Use it on structured 6-panels, snapbacks and fitted caps.',
          'Chenille fails when the lettering is thin. Chenille is made of yarn tufts, so a 3 mm stroke has nothing to hold. Minimum stroke is about 6 mm.',
          'Woven patches fail when they are too small for the detail. Below 4 cm wide, small text disappears into the weave.',
          'Leather patches fail when the leather is too thin. A 1.2 mm split leather will curl at the edges after a season; we use 1.6–2.0 mm.',
          'Screen print fails on mesh and on dark colours that need a white underlay. On a mesh back, print falls through the holes.',
          'Heat transfer fails after too many hot washes. It is a legitimate choice for a one-off event, not for a uniform program.',
        ],
      },
      {
        h2: 'What is included in the piece price',
        paras: [
          'One front logo in up to 12 thread colours is inside the piece price on every style in the catalogue. Additional positions — side, back, visor — are quoted per stitch count. Patches and prints are quoted per artwork because the size and colour count vary so much.',
        ],
        bullets: [
          'Included: one front embroidery, up to 12 cm wide, up to 12 thread colours, one digitising.',
          'Quoted separately: side and back hits, visor stitch, patches, prints, 3D puff upgrade.',
          'No charge: thread colour changes inside the 12-colour limit, logo repositioning inside the front panel, label and hang tag artwork setup.',
        ],
      },
    ],
    faqs: [
      { q: 'Is 3D puff worth the upgrade?', a: 'For one bold logo on a structured crown, yes — it is the most visible upgrade per dollar. For fine detail or a soft dad hat, no: it distorts and costs more.' },
      { q: 'Can I combine embroidery and a patch?', a: 'Yes. A woven or leather patch with an embroidered wordmark beside it is common and cheap, because the patch carries the complex part and the embroidery carries the simple part.' },
      { q: 'How many colours can a logo have?', a: 'Up to 12 thread colours in embroidery at no extra cost. Above that, a woven patch handles the colour count better and is usually cheaper than 13 thread changes.' },
      { q: 'Does embroidery shrink the cap?', a: 'Slightly, on soft fabrics. Dense logos can pull an unstructured crown by 2–3 mm across the front panel, which is why we recommend a test sample on a new logo.' },
    ],
    related: ['how-to-order-custom-caps', 'custom-cap-fabric-guide', 'pricing'],
  },
  {
    slug: 'custom-cap-fabric-guide',
    title: 'Cap Fabric Guide',
    serp: 'Cap Fabric Guide — Twill, Brushed Cotton, Wool & Mesh',
    desc: 'Cap fabrics compared by weight, hand feel, shrinkage and best use: cotton twill, brushed cotton, washed cotton, poly-cotton, wool blend, nylon ripstop and polyester mesh.',
    h1: 'Cap Fabric Guide: Weight, Hand Feel and What to Pick',
    eyebrow: 'Materials guide',
    updated: '2026-11-30',
    read: 6,
    answer:
      'Cotton twill at 260–280 gsm is the default cap fabric — crisp, holds embroidery well and takes dye cleanly. Brushed cotton is softer and warmer, washed cotton is vintage, poly-cotton holds colour longest, wool blend is the premium matte option, and polyester mesh or ripstop is for performance and rain.',
    sections: [
      {
        h2: 'The fabrics we keep in stock',
        paras: ['These are the fabrics we can cut from 10 pcs without a custom dye lot. Anything else is available but adds a dyeing lead time of about 10 days.'],
        table: {
          caption: 'Fabric properties at a glance',
          head: ['Fabric', 'Weight', 'Hand feel', 'Shrinkage', 'Best for'],
          rows: [
            ['Cotton twill', '260–280 gsm', 'Crisp, dry', '2–3%', 'Retail 6-panels, crisp logos'],
            ['Brushed cotton', '280–320 gsm', 'Soft, warm, matte', '2–3%', 'Dad hats, autumn drops'],
            ['Washed cotton', '240–280 gsm', 'Broken-in, faded', 'Pre-shrunk', 'Vintage and workwear brands'],
            ['Garment-dyed canvas', '300–340 gsm', 'Heavy, structured', 'Pre-shrunk', 'Premium unstructured caps'],
            ['Poly-cotton (65/35)', '240–260 gsm', 'Smooth, slightly slick', 'Under 1%', 'Uniforms, colour-critical runs'],
            ['Wool blend (60/40)', '300–340 gsm', 'Dense, matte, premium', '1–2%', 'Fitted caps, varsity programs'],
            ['Nylon ripstop', '40–70D', 'Thin, technical, noisy', 'Nil', 'Waterproof and packable styles'],
            ['Polyester mesh', '—', 'Open, breathable', 'Nil', 'Trucker backs, summer buckets'],
            ['Polyester micro-pique', '160–180 gsm', 'Light, wicking', 'Nil', 'Golf and running caps'],
          ],
        },
      },
      {
        h2: 'Why weight matters more than the name',
        paras: [
          'A "cotton cap" can be 180 gsm or 340 gsm, and the difference is the entire product. Under 220 gsm the crown collapses, the embroidery puckers and the cap reads as a giveaway. Above 300 gsm it holds a shape and feels like retail.',
          'Our default is 260–280 gsm because it balances structure with comfort in summer. If you are selling into a cold market, 300–320 gsm brushed cotton is the better call.',
        ],
      },
      {
        h2: 'Colourfastness and the washes that ruin caps',
        paras: [
          'Our panels test at colourfastness Grade 4 on the grey scale, which means a moderate colour change after repeated washing — acceptable for apparel, not invisible. Dark navy and black are the honest weak points in any dyed cotton.',
          'If colour retention is the priority — uniforms, a colour-critical brand palette — poly-cotton is the rational choice. It takes about 1% shrinkage, holds dye better than cotton, and embroiders cleanly. It just does not feel as good.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the best fabric for embroidery?', a: 'Cotton twill at 260–280 gsm. It is dense enough to support stitches without puckering and matte enough that the thread does not shine against it.' },
      { q: 'Is wool blend itchy?', a: 'A 60/40 wool blend with a cotton sweatband is not itchy in normal wear. Buyers who are sensitive should choose brushed cotton instead — it is softer and a little cheaper.' },
      { q: 'Can you supply organic or recycled fabric?', a: 'Recycled polyester mesh and GOTS-certified organic cotton are available with a mill certificate, usually with a 10-day dye lead time and a 5–12% price premium.' },
      { q: 'Do you pre-shrink?', a: 'Washed and garment-dyed cottons are pre-shrunk before decoration. Standard cotton twill shrinks 2–3% on the first wash, which is why we cut the pattern with that allowance built in.' },
    ],
    related: ['custom-cap-decoration-guide', 'size-guide', 'pricing'],
  },
];

export const guideBySlug = Object.fromEntries(GUIDES.map((g) => [g.slug, g]));
