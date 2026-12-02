import { site } from '../site.config.mjs';
import {
  page, esc, crumbs, ctaBand, dataTable, faqBlock, facts, ICON, notice, sectionHead, stepsGrid, waLink,
} from '../lib/ui.mjs';
import { breadcrumbSchema, faqSchema, organizationSchema, howToSchema } from '../lib/seo.mjs';
import { PROCESS_STEPS, MASTER_FAQ, PRODUCTS } from '../data/index.mjs';

export function aboutPage() {
  const faqs = [
    { q: 'When was Raymark founded?', a: `${site.founded}, in Heze, Shandong, China. The workshop has grown to 420 m² with 18 staff, four Tajima TMCR-V12 embroidery machines and 12 sewing machines.` },
    { q: 'How big is the factory?', a: '420 m², 18 staff: a 3-person sample team, 3 cutting, 3 embroidery, 5 sewing and 3 QC. Monthly capacity is 25,000 caps, peaking at 40,000.' },
    { q: 'Who will I deal with?', a: `Kang Xiaobai (康小白) is founder and general manager; Ma Chao (马超) is the foreign trade manager who handles quotes, samples and production updates. You can reach either through ${site.email} or WhatsApp ${site.phoneDisplay}.` },
    { q: 'Which markets do you export to?', a: 'The United States, Canada, the United Kingdom, Australia, New Zealand, Spain, France and Germany, with regular shipments to the Netherlands and Ireland.' },
    { q: 'Can I visit the factory?', a: 'Yes. Heze is about 2 hours by high-speed rail from Jinan and 3.5 hours from Shanghai. Tell us a date and we will arrange a line walk-through and a sample review.' },
  ];

  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'About the factory' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">The factory</span>
    <h1>420 m² in Heze,<br />18 people, since 2014.</h1>
    <p class="lede" style="margin-top:16px">We are not a trading company reselling someone else's caps. Cutting, embroidery, sewing and QC happen in one building, which is why a 10-pc order and a 10,000-pc order come off the same floor with the same people.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${facts([
      [String(site.founded), 'Founded'],
      [`${site.factory.areaSqm} m²`, 'Workshop'],
      [String(site.factory.staff), 'Staff'],
      ['25,000', 'Caps / month'],
    ])}
    <div class="grid g2" style="gap:56px;align-items:start;margin-top:56px">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">The name</h2>
        <p>${esc(site.brandMeaning)}</p>
        <p>That is the whole brand strategy: a cap is a small, cheap object that carries a logo in front of a lot of people. If the embroidery is clean, the crown holds and the colour is right, it works harder than most advertising.</p>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin:32px 0 16px">What we are good at</h2>
        <p>Short runs with real decoration. Most of our orders are between 50 and 500 caps with one or two logo positions, which is exactly the order size that large factories turn away and small workshops cannot decorate well.</p>
        <p>We are less good at things outside headwear. We do not make bags, socks or t-shirts, and we say so rather than taking an order we would have to subcontract.</p>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">The people</h2>
        <div class="spec-list">
          ${site.people
            .map(
              (p) => `<div><dt>${esc(p.name)} · ${esc(p.role)}</dt><dd>${esc(p.nameCn)}</dd></div>`
            )
            .join('')}
          <div><dt>Sample team</dt><dd>3 people, patterns and pre-production samples</dd></div>
          <div><dt>Cutting</dt><dd>${site.factory.productionTeam.cutting} people</dd></div>
          <div><dt>Embroidery</dt><dd>${site.factory.productionTeam.embroidery} people</dd></div>
          <div><dt>Sewing</dt><dd>${site.factory.productionTeam.sewing} people</dd></div>
          <div><dt>Quality control</dt><dd>${site.factory.productionTeam.qc} people</dd></div>
        </div>
        <div class="callout callout--tip mt-3">
          <strong>Who answers the email</strong>
          <p class="small mb-0">Ma Chao handles quotes, sampling and production updates — usually within 12 working hours, seven days a week. ${esc(site.hours)}.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        ${sectionHead({ eyebrow: 'Equipment', title: 'What is on the floor.' })}
        ${dataTable({
          head: ['Machine', 'Qty', 'What it does'],
          rows: [
            ['Tajima TMCR-V12 embroidery', '4', '12 needles each; flat, 3D puff, chenille and appliqué'],
            ['Cutting table', '1', 'Pattern laying and cutting'],
            ['Industrial sewing machine', '12', 'Crowns, visors, bands, closures'],
            ['Laser machine', '1', 'Leather patches, perforation, cutting'],
            ['Heat press', '2', 'Heat transfer, patches, seams'],
          ],
        })}
      </div>
      <div>
        ${sectionHead({ eyebrow: 'Capacity', title: 'Room for your reorder.' })}
        <p>25,000 caps a month at normal load, 40,000 at peak with overtime on the sewing line. That headroom matters for a brand that reorders: your second run does not wait behind a container order.</p>
        ${dataTable({
          head: ['Measure', 'Figure'],
          rows: [
            ['Monthly capacity', '25,000 caps'],
            ['Peak capacity', '40,000 caps'],
            ['Sampling', site.factory.sampleDays],
            ['Bulk production', site.factory.bulkDays],
            ['Minimum order', '10 pcs per style'],
          ],
        })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">Where the caps go</h2>
        <p>Our main export markets are the United States, Canada, the United Kingdom, Australia, New Zealand, Spain, France and Germany, with regular shipments to the Netherlands and Ireland.</p>
        <div class="pill-row" style="margin-top:14px">
          ${site.factory.markets.map((m) => `<span class="pill">${esc(m)}</span>`).join('')}
        </div>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">What we will not do</h2>
        <ul class="checklist">
          <li>Claim a factory certification we do not hold — no ISO, BSCI or WRAP badge on this site.</li>
          <li>Print another organisation's trademark, including professional league and team marks.</li>
          <li>Quote a lead time we cannot hold to win an order.</li>
          <li>Take a product category outside headwear and subcontract it.</li>
        </ul>
        <a class="link-arrow mt-2" href="/quality-and-compliance/">How compliance actually works here ${ICON.arrow}</a>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap narrow-copy">${faqBlock(faqs, { title: 'About the factory — questions' })}</div>
</section>

${ctaBand({ title: 'Visit us, or send a sample.', text: 'Heze is two hours by rail from Jinan. If a visit is not practical, send a cap you already sell and we will return a pattern and a sample.' })}
`;

  return page({
    url: '/about/',
    title: 'About Raymark — Custom Hat Factory in Heze Since 2014',
    description:
      'Inside Heze Raymark: a 420 m² custom hat workshop with 18 staff, four Tajima TMCR-V12 machines, 25,000 caps monthly capacity and exports to the US, UK, Canada, Australia and the EU.',
    active: 'Factory',
    body,
    jsonLd: [
      organizationSchema(),
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'About the factory', href: '/about/' }]),
      faqSchema(faqs),
    ],
  });
}

export function qualityPage() {
  const faqs = [
    { q: 'Do you hold ISO, BSCI or WRAP certification?', a: 'No. We hold no third-party factory certification and we do not display any certification badge. What we publish is our own measured lot data and the material documentation we can pass to your compliance file.' },
    { q: 'What test figures can you share?', a: `UPF 50+ on performance fabrics, colourfastness grade 4, formaldehyde under 20 ppm and azo dyes not detected. Where these come from a mill report we can share the report; where they come from our own lot check we share the check sheet.` },
    { q: 'Can you produce to CPSIA requirements?', a: 'We produce to CPSIA-aware specifications — nickel-free hardware, phthalate-free prints, no small detachable parts on infant sizes — and we share the declarations we hold. We are not a certified lab and cannot issue a CPSIA certificate; your importer of record confirms compliance.' },
    { q: 'How is quality checked?', a: 'A 3-person QC team checks every lot: measurements against the size sheet, logo position against the approved sample, thread trims, colour against the approved standard, and the closure. AQL 2.5 is our default inspection level.' },
    { q: 'What happens if bulk is wrong?', a: 'If bulk shows our production fault — wrong artwork, wrong colourway against the approved proof, or a colour difference beyond the approved standard — we remake or exchange. Report it within 15 days of delivery.' },
  ];

  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'Quality & compliance' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">Quality &amp; compliance</span>
    <h1>Tested numbers,<br />no invented badges.</h1>
    <p class="lede" style="margin-top:16px">We do not hold ISO, BSCI or WRAP certification, and this page will not pretend otherwise. What we do have is measured lot data, a compliance-aware trim specification for kids, and documentation you can hand to your broker.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Measured', title: 'The four figures we publish.', text: 'These are our own production-lot measurements and mill declarations, not a certificate.' })}
    ${dataTable({
      caption: 'Test results on production lots',
      head: ['Test', 'Result', 'Source', 'What it means for you'],
      rows: [
        ['UV protection', site.quality.upf, 'Fabric mill report', 'Supports a UPF claim on performance styles'],
        ['Colourfastness', site.quality.colorfastness, 'Grey-scale check per lot', 'Moderate colour change after repeated washing; acceptable for apparel'],
        ['Formaldehyde', site.quality.formaldehyde, 'Mill declaration', 'Below common US and EU limits for apparel textiles'],
        ['Azo dyes', site.quality.azo, 'Mill declaration', 'No azo colourants detected in the dyed fabrics we use'],
      ],
    })}
    <p class="small muted mt-2">${esc(site.quality.note)}</p>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">US and EU compliance support</h2>
        <ul class="checklist">
          ${site.quality.compliance.map((c) => `<li>${esc(c)}</li>`).join('')}
        </ul>
        <div class="callout callout--warn mt-3">
          <strong>What we cannot do</strong>
          <p class="small mb-0">We cannot issue a CPSIA certificate, an EU Declaration of Conformity, or a test report in our own name. Compliance is confirmed by an accredited lab engaged by you or your importer — we support it with materials, declarations and production control.</p>
        </div>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">Kids and baby trims</h2>
        ${dataTable({
          head: ['Part', 'Specification'],
          rows: [
            ['Hardware', 'Nickel-free snaps and eyelets'],
            ['Prints and inks', 'Phthalate-free'],
            ['Small parts', 'No detachable components on infant sizes'],
            ['Chin strap', 'Breakaway clip standard on 6–24 months'],
            ['Sweatband', 'Soft brushed cotton, no stiffener'],
            ['Labels', 'Printed care and safety label in the neck'],
          ],
        })}
        <p class="small muted mt-2">This is the trim specification we produce to. Your compliance team should confirm it against the market you sell into.</p>
        <a class="link-arrow mt-2" href="/contact/">Ask for the declarations we hold ${ICON.arrow}</a>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">How a lot is checked</h2>
        <ol class="steps-list">
          <li><b>Cutting check.</b> Panel count, grain direction and size marks against the lay sheet.</li>
          <li><b>First-off approval.</b> The first completed cap of the lot is compared to the approved sample before the line continues.</li>
          <li><b>Inline embroidery check.</b> Logo position, stitch density, thread trims and colour against the approved thread card.</li>
          <li><b>Final QC.</b> Measurements, closure function, sweatband, loose threads, colour under daylight. AQL 2.5 by default.</li>
          <li><b>Packing check.</b> Size stickers, polybags and carton count against the packing list.</li>
        </ol>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">If something is wrong</h2>
        ${dataTable({
          head: ['Problem', 'What we do'],
          rows: [
            ['Wrong artwork or placement', 'Remake at our cost'],
            ['Colour outside the approved standard', 'Remake or exchange'],
            ['Sewing or hardware defect', 'Free rework within 15 days'],
            ['Buyer selected the wrong size', 'Not covered — sizes can be reordered'],
            ['Change of mind after delivery', 'Not covered'],
            ['Normal wear or sun fade', 'Outside warranty'],
          ],
        })}
        <p class="small muted mt-2">Full wording on <a href="/policies/">returns and warranty</a>. Report defects with photos and the carton number so we can trace the lot.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap narrow-copy">${faqBlock(faqs, { title: 'Compliance questions' })}</div>
</section>

${ctaBand({ title: 'Need the paperwork before you order?', text: 'Tell us the market, the product and the age group. We will send the declarations and lot data we hold so your lab or broker can work from them.' })}
`;

  return page({
    url: '/quality-and-compliance/',
    title: 'Quality & Compliance — Test Data and CPSIA Support',
    description:
      'Our measured figures: UPF 50+, colourfastness grade 4, formaldehyde under 20 ppm, azo not detected. How we support CPSIA and EU compliance — and the certifications we do not hold.',
    active: 'Pricing',
    body,
    jsonLd: [
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Quality & compliance', href: '/quality-and-compliance/' }]),
      faqSchema(faqs),
    ],
  });
}

export function caseStudyPage() {
  const faqs = [
    { q: 'What was the brief?', a: `An overseas niche apparel brand needed ${site.caseStudy.qty} caps in four colourways with 3D puff embroidery on a heavy brushed-twill 6-panel, delivered in 15 days from approved proof.` },
    { q: 'How was 15 days possible?', a: 'A catalogue shape, an approved sample already on file, vector artwork and a single decoration method. Cutting started the day after the deposit cleared and the four colourways ran back to back on the Tajima heads.' },
    { q: 'What did the buyer check before bulk?', a: 'The physical sample: crown height, puff height, stitch density, the four thread colours against the brand Pantone references, and the closure.' },
  ];

  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'Case study' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">Case study</span>
    <h1>1,200 caps, 3D puff,<br />15 days.</h1>
    <p class="lede" style="margin-top:16px">${esc(site.caseStudy.summary)}</p>
    <div class="hero__stats" style="margin-top:26px;max-width:820px">
      <div class="hero__stat"><b>1,200</b><span>Pieces</span></div>
      <div class="hero__stat"><b>4</b><span>Colourways</span></div>
      <div class="hero__stat"><b>3D puff</b><span>Decoration</span></div>
      <div class="hero__stat"><b>15 days</b><span>Proof to dispatch</span></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">The brief</h2>
        <p>An overseas niche apparel brand was releasing a winter drop and wanted headwear that matched their heavyweight jersey line: a heavy brushed-twill 6-panel, a low-ish crown, and a logo that stood proud of the fabric.</p>
        <p>Four colourways, 300 caps each. The drop date was fixed and the brand had already sold pre-orders, which meant a late delivery was worse than a higher price.</p>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin:32px 0 16px">What we did</h2>
        <ul class="checklist">
          <li>Recommended 3D puff on the front panel and a flat stitch on the back — puff reads well on a structured front, badly on a curved rear seam.</li>
          <li>Matched four thread colours to the brand's Pantone references and sent a stitch-out photo with the sample.</li>
          <li>Cut and numbered the four colourways so the Tajima heads could run back to back without a full re-thread between batches.</li>
          <li>Packed 300 per colourway with a colour-and-size carton label, so the brand could ship individual orders straight from the carton.</li>
        </ul>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">The timeline</h2>
        ${dataTable({
          head: ['Day', 'Milestone'],
          rows: [
            ['0', 'Artwork and four Pantone references received'],
            ['1', 'Digital proof approved'],
            ['2', 'Physical sample dispatched'],
            ['5', 'Sample approved by the buyer'],
            ['6', 'Deposit received, fabric booked'],
            ['7–16', 'Cutting, embroidery and sewing across four colourways'],
            ['17', 'Final QC and packing'],
            ['18', 'Balance settled, DDP air booked'],
            ['21', 'Delivered to the brand’s US warehouse'],
          ],
        })}
        <div class="callout callout--tip mt-3">
          <strong>15 days, proof to dispatch</strong>
          <p class="small mb-0">The order was a catalogue shape with an approved sample on file. A brand-new pattern would add 2–4 days of sampling and one revision round.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">What made it work</h2>
        <div class="stack">
          <div style="border-top:1px solid var(--line);padding-top:16px">
            <h3 style="font-size:1rem;margin-bottom:6px">One shape, four colourways</h3>
            <p class="small muted mb-0">Repeating a pattern across colourways is far faster than four different shapes, because the cutting lay and the machine setup carry over.</p>
          </div>
          <div style="border-top:1px solid var(--line);padding-top:16px">
            <h3 style="font-size:1rem;margin-bottom:6px">Vector artwork on day one</h3>
            <p class="small muted mb-0">Live-path artwork meant digitising took hours, not days. A logo photographed off a screen is the single most common cause of a delayed sample.</p>
          </div>
          <div style="border-top:1px solid var(--line);padding-top:16px">
            <h3 style="font-size:1rem;margin-bottom:6px">A fast sample approval</h3>
            <p class="small muted mb-0">The buyer approved the physical sample the day it arrived. Every day a sample sits unapproved is a day the bulk slot is not booked.</p>
          </div>
        </div>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">The numbers</h2>
        ${dataTable({
          head: ['Item', 'Detail'],
          rows: [
            ['Quantity', `${site.caseStudy.qty} pcs`],
            ['Colourways', '4 × 300 pcs'],
            ['Build', 'Heavy brushed-twill 6-panel'],
            ['Decoration', '3D puff front, flat back'],
            ['Sample', '2 days to dispatch'],
            ['Bulk', '15 days from approved proof to dispatch'],
            ['Delivery', 'DDP air to a US warehouse'],
            ['Reported defects', 'None flagged by the buyer in the 15-day window'],
          ],
        })}
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2" style="padding-top:0">
  <div class="wrap narrow-copy">${faqBlock(faqs, { title: 'Case study questions' })}</div>
</section>

${ctaBand({ title: 'Have a drop date?', text: 'Send the date, the quantity and the artwork. We will tell you the last day we can accept artwork and still deliver before it.' })}
`;

  return page({
    url: '/case-study/',
    title: 'Case Study: 1,200 Caps, 3D Puff Embroidery, 15 Days',
    description:
      'How an overseas niche apparel brand got 1,200 3D-puff embroidered caps in four colourways in 15 days from approved proof — brief, timeline and what made the schedule work.',
    active: 'Factory',
    body,
    jsonLd: [
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Case study', href: '/case-study/' }]),
      faqSchema(faqs),
    ],
  });
}

export function processPage() {
  const faqs = [
    { q: 'How long does the whole process take?', a: 'Four to five weeks on a first order: one day for a quote and proof, 2–4 days for a sample, 12–18 days production and 8–12 days DDP air. A repeat order without sampling saves about a week.' },
    { q: 'What do you need from me to quote?', a: 'Artwork, quantity per colourway, the style or a reference photo, colour references and your postcode. With those five things we quote a firm landed price in one working day.' },
    { q: 'When do I pay?', a: '30% when you approve the sample, 70% before shipment. The sample fee (USD 30) is paid at the start and credited back at 200 pcs.' },
    { q: 'Will I see the caps before they ship?', a: 'Yes. We send photos at cutting, at embroidery and of the packed cartons. If you want a third-party inspection, we will host it at the factory.' },
  ];

  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'How ordering works' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">Process</span>
    <h1>How ordering works,<br />step by step.</h1>
    <p class="lede" style="margin-top:16px">Six steps, fixed timings and one written approval gate: nothing goes to bulk until you have signed off a physical sample. This is the same process for 10 caps and 10,000.</p>
    <div class="hero__ctas" style="margin-top:24px">
      <a class="btn btn--red" href="/contact/">Start a quote ${ICON.arrow}</a>
      <a class="btn btn--ghost" href="${waLink()}" target="_blank" rel="noopener">${ICON.wa} ${esc(site.phoneDisplay)}</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">${stepsGrid(PROCESS_STEPS)}</div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">The dated timeline</h2>
        ${dataTable({
          caption: 'First order, 100 caps, DDP air to the US West Coast',
          head: ['Stage', 'Working days', 'Calendar'],
          rows: [
            ['Quote and digital proof', '1', 'Day 1'],
            ['Sample production', '2–4', 'Days 1–4'],
            ['Sample transit', '3–5', 'Days 4–8'],
            ['Sample approval', 'you', '—'],
            ['Bulk production', '12–18', 'Days 9–26'],
            ['DDP air', '8–12', 'Days 26–38'],
          ],
        })}
        <p class="small muted mt-2">Add a week if artwork needs to be redrawn, or if you request a second sample revision.</p>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">What slows an order down</h2>
        <ul class="checklist">
          <li>Artwork sent as a screenshot or a photo of a screen — adds a day of redrawing.</li>
          <li>No colour reference, so the first sample uses our nearest stock colour and needs a revision.</li>
          <li>A sample sitting unapproved for a week. The production slot is not booked until you approve.</li>
          <li>Adding a logo position after the sample is approved — that is a new sample and a new approval.</li>
          <li>Paying the deposit by a method with a clearing delay. We book fabric when the money lands.</li>
        </ul>
        <div class="notice mt-3">
          <span>${ICON.check}</span>
          <span><strong>Event deadline?</strong> Tell us the date in the first message. We will give you a written artwork cut-off rather than a hopeful lead time.</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Paperwork', title: 'What you receive.' })}
    <div class="grid g3" style="gap:24px">
      <div class="aside-card">
        <h3>Before production</h3>
        <ul>
          <li>Priced quote with DDP freight</li>
          <li>Digital proof / mockup</li>
          <li>Sample tracking number</li>
          <li>Approval record with thread colours</li>
        </ul>
      </div>
      <div class="aside-card">
        <h3>During production</h3>
        <ul>
          <li>Photos at cutting</li>
          <li>Photos at embroidery</li>
          <li>QC summary for the lot</li>
          <li>Packing list draft</li>
        </ul>
      </div>
      <div class="aside-card">
        <h3>At shipment</h3>
        <ul>
          <li>Commercial invoice</li>
          <li>Packing list</li>
          <li>Air waybill / tracking</li>
          <li>DDP delivery confirmation</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap narrow-copy">${faqBlock(faqs, { title: 'Process questions' })}</div>
</section>

${ctaBand({})}
`;

  return page({
    url: '/how-ordering-works/',
    title: 'How to Order Custom Caps — Six Steps, Dated Timeline',
    description:
      'From artwork to DDP delivery in six steps: quote and proof in 1 day, USD 30 sample in 2–4 days, 30% deposit, 12–18 day bulk production, 70% balance and 8–12 day air freight.',
    active: 'Pricing',
    body,
    jsonLd: [
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'How ordering works', href: '/how-ordering-works/' }]),
      faqSchema(faqs),
      howToSchema(),
    ],
  });
}
