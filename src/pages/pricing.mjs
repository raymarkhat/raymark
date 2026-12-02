import { site, tiersFor, ddpEstimate, unitPrice, money } from '../site.config.mjs';
import {
  page, esc, crumbs, ctaBand, dataTable, faqBlock, ICON, notice, sectionHead, waLink,
} from '../lib/ui.mjs';
import { breadcrumbSchema, faqSchema, serviceSchema, howToSchema } from '../lib/seo.mjs';
import { PRODUCTS, PAGES } from '../data/index.mjs';

const STYLE_ROWS = PRODUCTS.filter((p) => p.parent !== 'custom-hat' && p.parent !== 'club-team-event-styles');

export function pricingPage() {
  const faqs = [
    { q: 'What is the minimum order quantity?', a: '10 pcs per style, colour and logo. Sizes can be mixed inside one lot. 10–49 pcs are priced at 1.25× the 50-pc unit price because setup time does not shrink with quantity.' },
    { q: 'Why is there a 1.25× factor on 10–49 pcs?', a: 'A digitised embroidery file, a proof, a cutting lay and a machine setup cost the same on 10 caps as on 1,000. The factor spreads that fixed cost over a short run instead of hiding it in a 500-pc minimum.' },
    { q: 'Is the sample fee refundable?', a: `Yes. USD ${site.commercial.sampleFee} per style, credited back in full on a bulk order of ${site.commercial.sampleRefundAt} pcs or more of that style.` },
    { q: 'What are the payment terms?', a: '30% deposit to start production, 70% balance before shipment. T/T or Alibaba Trade Assurance. No card payment on this site — every order is quoted first.' },
    { q: 'How is DDP freight calculated?', a: 'On chargeable weight, which for caps is volume weight — a carton of caps is larger than it is heavy. The USD 68 / 182 / 862 figures are real quotes for 10 / 100 / 500 caps to a US West Coast address; other quantities and destinations are quoted per order.' },
    { q: 'Do prices include the logo setup?', a: 'Yes. One file digitising, one front embroidery position in up to 12 thread colours and one proof round are included. There is no plate, screen or setup fee on top.' },
    { q: 'Can I get a lower price than the 1,000+ tier?', a: 'Above 5,000 pcs we quote individually, usually 3–6% below the 1,000-tier price depending on fabric and decoration. Ask before you commit to a large run.' },
  ];

  const exampleQty = 100;
  const exampleUnit = Number(unitPrice(4.6, exampleQty));
  const exampleGoods = exampleUnit * exampleQty;
  const exampleFreight = ddpEstimate(exampleQty);

  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'Pricing & MOQ' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">Pricing</span>
    <h1>Transparent pricing,<br />from 10 pcs.</h1>
    <p class="lede" style="margin-top:16px">Every style has a published unit price at five quantity tiers, a fixed USD ${site.commercial.sampleFee} sample fee that is credited back at ${site.commercial.sampleRefundAt} pcs, and a DDP freight estimate for US delivery. No hidden setup fee, no "contact us for pricing".</p>
    <div class="hero__stats" style="margin-top:26px;max-width:760px">
      <div class="hero__stat"><b>10 pcs</b><span>Minimum</span></div>
      <div class="hero__stat"><b>1.25×</b><span>Short-run factor</span></div>
      <div class="hero__stat"><b>$${site.commercial.sampleFee}</b><span>Sample / style</span></div>
      <div class="hero__stat"><b>30 / 70</b><span>Deposit / balance</span></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'The price list',
      title: 'Unit price by quantity.',
      text: 'One front embroidery in up to 12 thread colours, included. Prices in USD, freight excluded until the DDP estimate below.',
    })}
    ${dataTable({
      caption: 'USD per piece, standard build with one front logo',
      head: ['Style', '10–49', '50–99', '100–499', '500–999', '1,000+'],
      rows: STYLE_ROWS.map((p) => {
        const t = tiersFor(p.base);
        return [
          `<a href="${p.path}">${esc(p.name)}</a>`,
          `$${t[0].price}`,
          `$${t[1].price}`,
          `$${t[2].price}`,
          `$${t[3].price}`,
          `$${t[4].price}`,
        ];
      }),
    })}
    <p class="small muted mt-2">Custom-program builds are priced from the base style plus decoration. Patch, print and extra positions are quoted per artwork. Fabric upgrades (wool blend, recycled mesh, GOTS cotton) carry a 4–12% premium.</p>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">Why 10–49 pcs cost 1.25×</h2>
        <p>The fixed work on any order is the same whether you buy 10 caps or 1,000: an embroidery file has to be digitised, a proof approved, a cutting lay made, the machine threaded and set up, and every cap packed individually. On a 1,000-pc run that work is spread across 100 times as many pieces.</p>
        <p>Most factories solve this with a 500-pc minimum. We solve it with a factor, because a brand testing a design should not have to buy 400 caps it cannot sell.</p>
        <div class="callout callout--tip">
          <strong>The break-even is about 17 pcs</strong>
          <p class="small mb-0">Above 17 pieces, ordering at the 50-pc tier costs less per unit than ordering exactly what you need at the 10-pc tier — and you get the extra units free in effect.</p>
        </div>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">A real 100-pc order</h2>
        ${dataTable({
          caption: 'Classic 6-panel, one front embroidery, DDP to a US West Coast address',
          head: ['Line', 'Amount'],
          rows: [
            ['Goods — 100 × $' + money(exampleUnit), '$' + money(exampleGoods)],
            ['Sample fee (credited at 200 pcs)', '$' + site.commercial.sampleFee],
            ['DDP air freight, duty paid', '$' + exampleFreight],
            ['<strong>Landed total at 100 pcs</strong>', '<strong>$' + money(exampleGoods + exampleFreight) + '</strong>'],
            ['Landed cost per cap', '$' + money((exampleGoods + exampleFreight) / 100)],
          ],
        })}
        <p class="small muted mt-2">Paid 30% to start and 70% before shipment. The sample fee is refunded once the order passes ${site.commercial.sampleRefundAt} pcs, so it is excluded from this total.</p>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        ${sectionHead({ eyebrow: 'Freight', title: 'DDP estimate calculator.', text: 'Air freight to a US West Coast address, duties and delivery paid by us. Move the quantity to see the estimate change.' })}
        <div class="callout">
          <label for="ddp-qty" class="mono" style="display:block;margin-bottom:8px">QUANTITY (PCS)</label>
          <input id="ddp-qty" type="range" min="10" max="1000" step="10" value="100" data-ddp-range style="width:100%" />
          <div class="ddp__readout" data-ddp-readout>
            <b data-ddp-total>$182</b>
            <span><span data-ddp-qty>100</span> caps · <span data-ddp-unit>$1.82</span> per cap</span>
          </div>
          <p class="small muted mb-0">Estimates published for 10 / 100 / 500 caps; intermediate quantities are interpolated. Final figure is confirmed on the packed carton count.</p>
        </div>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin:0 0 16px">What is and is not included</h2>
        ${dataTable({
          head: ['Included in the price', 'Quoted separately'],
          rows: [
            ['Digitising, proof, one front embroidery', 'Extra logo positions (side, back, visor)'],
            ['Up to 12 thread colours', 'Chenille, woven or leather patches'],
            ['Metal buckle or hook-and-loop strap', 'Custom labels, hang tags, gift boxes'],
            ['Individual polybag and export carton', 'Per-piece name or number embroidery'],
            ['DDP freight on the estimator', 'Fabric upgrades (wool, recycled, GOTS)'],
          ],
        })}
        <div class="notice mt-3">
          <span>${ICON.check}</span>
          <span><strong>No payment online.</strong> Every order starts with a quote and a proof. <a href="/how-ordering-works/">See the process</a>.</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap narrow-copy">${faqBlock(faqs, { title: 'Pricing questions' })}</div>
</section>

${ctaBand({})}
`;

  return page({
    url: '/pricing/',
    title: 'Custom Hat Pricing — Tier Table, MOQ & DDP Freight',
    description:
      'Published unit prices for every custom hat style at 10, 50, 100, 500 and 1,000 pcs. 10-pc minimum, 1.25× short-run factor, USD 30 sample, DDP freight estimate to the US.',
    active: 'Pricing',
    body,
    jsonLd: [
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Pricing & MOQ', href: '/pricing/' }]),
      faqSchema(faqs),
      serviceSchema({
        name: 'Custom hat manufacturing, 10 pcs minimum',
        description:
          'Custom baseball caps and hats manufactured from 10 pcs per style with published tier pricing, a USD 30 physical sample and DDP shipping.',
        url: '/pricing/',
      }),
    ],
  });
}

export function samplingPage() {
  const faqs = [
    { q: 'How long does a sample take?', a: `2–4 days from confirmed artwork, including one embroidery setup. Printed and patch samples can take one extra day because the patch is made off-site.` },
    { q: 'How much is a sample?', a: `USD ${site.commercial.sampleFee} per style, including express freight. It is credited back in full on a bulk order of ${site.commercial.sampleRefundAt} pcs or more of that style.` },
    { q: 'How many revisions do I get?', a: 'One revision round is included on the sample. Additional rounds are charged at cost, usually USD 15–20 plus freight.' },
    { q: 'What if I need the sample faster?', a: 'Tell us the deadline. We can sometimes move a sample to the front of the queue for a 24-hour turnaround; it depends on the embroidery schedule that week.' },
    { q: 'Can you sample without a physical cap?', a: 'Yes for existing catalogue shapes and a digital proof you approve. A brand-new pattern needs a sample before bulk, because fit cannot be judged from a render.' },
  ];

  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'Sampling' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">Sampling</span>
    <h1>Hold a real sample in 2–4 days.</h1>
    <p class="lede" style="margin-top:16px">USD ${site.commercial.sampleFee} per style, credited back at ${site.commercial.sampleRefundAt} pcs. Our three-person sample team patterns, digitises, cuts and sews in the same building as production — so the sample you approve is the cap you get.</p>
    <div class="hero__ctas" style="margin-top:24px">
      <a class="btn btn--red" href="/contact/">Request a sample ${ICON.arrow}</a>
      <a class="btn btn--ghost" href="${waLink('Hi Raymark, I would like to order a sample. Here is my logo and the style I want.')}" target="_blank" rel="noopener">${ICON.wa} Send artwork on WhatsApp</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">What the $${site.commercial.sampleFee} covers</h2>
        ${dataTable({
          head: ['Included', 'Not included'],
          rows: [
            ['One embroidery digitising, up to 12 colours', 'A second logo position in the same sample'],
            ['Catalogue shape, fabric and colour', 'New pattern development (quoted separately)'],
            ['One revision round after feedback', 'Pantone dyeing with a physical lab dip'],
            ['Express freight to your address', 'Import duty on the sample (usually nil for 1–2 pcs)'],
          ],
        })}
        <div class="callout callout--note mt-3">
          <strong>The fee comes back</strong>
          <p class="small mb-0">Order ${site.commercial.sampleRefundAt} pcs or more of the sampled style and the USD ${site.commercial.sampleFee} is credited in full against the invoice. Below ${site.commercial.sampleRefundAt} pcs it is not refundable — the sample is protecting a small order where a remake would wipe out the margin.</p>
        </div>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">The sampling timeline</h2>
        ${dataTable({
          head: ['Day', 'What happens'],
          rows: [
            ['Day 0', 'Artwork and style confirmed; sample fee paid'],
            ['Day 1', 'Digitising, proof approval, fabric pulled'],
            ['Day 2–3', 'Cutting, embroidery, sewing'],
            ['Day 3–4', 'QC, photos sent to you, express dispatch'],
            ['Day 5–8', 'Sample in your hands (DHL / FedEx transit)'],
          ],
        })}
        <p class="small muted mt-2">Transit time depends on destination; the 2–4 days covers our production, not the courier.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">What to check when it arrives</h2>
        <ol class="steps-list">
          <li><b>Fit the sample on a real person.</b> Not yourself at a desk — the buyer, the club member, the person whose head you measured.</li>
          <li><b>Look at the logo in daylight.</b> Screen colour and thread colour differ. If it matters, approve the thread pantone before bulk.</li>
          <li><b>Count the stitch density.</b> Dense logos look sharp but stiffen the panel. Ask for a lower density if it feels like cardboard.</li>
          <li><b>Wash it once.</b> A sample you can wash tells you about shrinkage, colourfastness and whether the brim holds.</li>
          <li><b>Check the closure and the sweatband.</b> These are the parts that fail first in wear, and the easiest to change before bulk.</li>
        </ol>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">Approving the sample</h2>
        <p>When you approve, we photograph the approved sample, log the thread colours and attach both to your order record. Bulk is then checked against that reference, not against the digital proof.</p>
        <p>If bulk arrives different from the approved sample, that is our fault and we remake it. If it differs from a digital proof you approved without a sample, that is why we recommend the sample.</p>
        <div class="notice">
          <span>${ICON.check}</span>
          <span>Approval is written — email or WhatsApp is fine. Nothing goes to bulk without it.</span>
        </div>
        <a class="link-arrow mt-3" href="/how-ordering-works/">See the full order process ${ICON.arrow}</a>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2" style="padding-top:0">
  <div class="wrap narrow-copy">${faqBlock(faqs, { title: 'Sampling questions' })}</div>
</section>

${ctaBand({ title: 'Send the logo.<br />We will send the cap.', text: 'A vector file, a style and a quantity is enough to start. You get a digital proof first, then a sample you can hold.' })}
`;

  return page({
    url: '/sampling/',
    title: 'Sample Custom Caps in 2–4 Days — USD 30, Credited Back',
    description:
      'Physical custom cap samples in 2–4 days for USD 30 per style, credited back at 200 pcs. What the fee covers, the timeline, and what to check before approving bulk.',
    active: 'Pricing',
    body,
    jsonLd: [
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Sampling', href: '/sampling/' }]),
      faqSchema(faqs),
      howToSchema(),
    ],
  });
}

export function shippingPage() {
  const faqs = [
    { q: 'Do you ship DDP?', a: `Yes. DDP air to the US, Canada, UK, Australia and the EU is our default: the freight quote includes duty and delivery to your door. Reference DDP air to a US West Coast address is about $68 for 10 caps, $182 for 100 and $862 for 500.` },
    { q: 'How long does shipping take?', a: 'DDP air is 8–12 days door to door to the US West Coast, 10–14 days to the East Coast and 9–14 days to Europe. Sea freight is available for orders above about 2,000 caps and takes 28–40 days.' },
    { q: 'Can I use my own forwarder?', a: 'Yes — FOB Qingdao if you have a forwarder. We deliver to their warehouse and provide the export documents. Most first-time buyers should use DDP because it removes the customs step.' },
    { q: 'Who pays the duty?', a: 'On DDP, we do. The price you are quoted includes duty and delivery, so there is no invoice on arrival. On FOB, the importer of record pays.' },
    { q: 'What about samples?', a: 'Samples ship by DHL or FedEx express, typically 3–5 days in transit, and the sample fee includes that freight.' },
  ];

  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'Shipping & DDP' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">Shipping</span>
    <h1>DDP to your door,<br />duty paid.</h1>
    <p class="lede" style="margin-top:16px">Air freight from Heze to the US West Coast takes 8–12 days after production, with duty and delivery included. Reference estimates: $68 for 10 caps, $182 for 100, $862 for 500.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        ${sectionHead({ eyebrow: 'Reference rates', title: 'DDP air to the US West Coast.', text: 'Duties and delivery included, estimated on chargeable weight. Caps are light for their size, so volume weight drives the number.' })}
        ${dataTable({
          caption: 'Published reference estimates',
          head: ['Quantity', 'Freight', 'Per cap', 'Transit'],
          rows: [
            ['10 caps', '$68', '$6.80', '8–12 days'],
            ['100 caps', '$182', '$1.82', '8–12 days'],
            ['500 caps', '$862', '$1.72', '8–12 days'],
          ],
        })}
        <p class="small muted mt-2">Other quantities and destinations are quoted per order. Larger orders drop toward $1.45–1.60 per cap on the air rate; sea freight is cheaper again above 2,000 pcs.</p>
      </div>
      <div>
        ${sectionHead({ eyebrow: 'Estimator', title: 'Estimate a quantity.', text: 'Pick a cap count to see the interpolated DDP estimate for a US West Coast address.' })}
        <div class="callout">
          <label for="ddp-qty-2" class="mono" style="display:block;margin-bottom:8px">QUANTITY (PCS)</label>
          <input id="ddp-qty-2" type="range" min="10" max="1000" step="10" value="100" data-ddp-range style="width:100%" />
          <div class="ddp__readout" data-ddp-readout>
            <b data-ddp-total>$182</b>
            <span><span data-ddp-qty>100</span> caps · <span data-ddp-unit>$1.82</span> per cap</span>
          </div>
          <p class="small muted mb-0">Estimates only. The final figure is confirmed on the packed carton count before you pay the balance.</p>
        </div>
        <a class="btn btn--red mt-2" href="/contact/">Get a freight quote for my order ${ICON.arrow}</a>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">DDP or FOB</h2>
        ${dataTable({
          head: ['', 'DDP (default)', 'FOB Qingdao'],
          rows: [
            ['Who clears customs', 'Us', 'You or your forwarder'],
            ['Duty and delivery', 'Included in our quote', 'Paid by the importer'],
            ['Invoice on arrival', 'None', 'Duty + local delivery'],
            ['Best for', 'First orders, small brands', 'Buyers with a forwarder'],
            ['Transit', '8–12 days to US West', 'Depends on your booking'],
          ],
        })}
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">Transit times by market</h2>
        ${dataTable({
          head: ['Destination', 'DDP air', 'Notes'],
          rows: [
            ['US West Coast', '8–12 days', 'LA, SF, Seattle'],
            ['US East Coast', '10–14 days', 'NY, Atlanta, Miami'],
            ['Canada', '9–13 days', 'Duty and GST handled'],
            ['United Kingdom', '9–13 days', 'Post-Brexit paperwork included'],
            ['EU (Spain, France, Germany)', '9–14 days', 'VAT and duty included'],
            ['Australia / New Zealand', '9–14 days', 'Biosecurity declaration for straw hats'],
          ],
        })}
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2" style="padding-top:0">
  <div class="wrap narrow-copy">${faqBlock(faqs, { title: 'Shipping questions' })}</div>
</section>

${ctaBand({ title: 'Tell us the postcode.<br />We will price the freight.', text: 'Freight is quoted with the goods so you see one landed number, not a product price plus a surprise.' })}
`;

  return page({
    url: '/shipping-and-lead-times/',
    title: 'DDP Shipping to the US & Europe — Rates and Transit Times',
    description:
      'DDP air freight from our Heze factory: about $68 for 10 caps, $182 for 100 and $862 for 500 to the US West Coast, 8–12 days door to door with duty paid. Transit times by market.',
    active: 'Pricing',
    body,
    jsonLd: [
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Shipping & DDP', href: '/shipping-and-lead-times/' }]),
      faqSchema(faqs),
    ],
  });
}
