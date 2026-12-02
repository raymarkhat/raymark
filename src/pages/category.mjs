import { site, tiersFor } from '../site.config.mjs';
import {
  page, esc, crumbs, productCard, ctaBand, dataTable, faqBlock, ICON, capImg, sectionHead, waLink,
} from '../lib/ui.mjs';
import { breadcrumbSchema, faqSchema, itemListSchema } from '../lib/seo.mjs';
import { CATEGORIES, childrenOf, PAGES } from '../data/index.mjs';

export function categoryPage(c) {
  const kids = childrenOf(c.id);
  const isCustom = c.id === 'custom-hat';
  const heroCaps = kids.slice(0, 3);

  const body = `
<div class="wrap" style="padding-top:22px">
  ${crumbs([{ label: 'Home', href: '/' }, { label: c.name }])}
</div>

<section class="phero">
  <div class="wrap phero__grid">
    <div>
      <span class="eyebrow">${esc(c.eyebrow)}</span>
      <h1>${esc(c.h1)}</h1>
      <p class="lede" style="margin-top:16px">${esc(c.answer)}</p>
      <div class="hero__ctas" style="margin:24px 0 26px">
        <a class="btn btn--red" href="/contact/">Get a quote ${ICON.arrow}</a>
        <a class="btn btn--ghost" href="${waLink(`Hi Raymark, I'd like a quote for ${c.name.toLowerCase()}.`)}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a>
      </div>
      <div class="hero__stats">
        <div class="hero__stat"><b>10 pcs</b><span>Minimum</span></div>
        <div class="hero__stat"><b>2–4 days</b><span>Sample</span></div>
        <div class="hero__stat"><b>12–18 days</b><span>Bulk</span></div>
        <div class="hero__stat"><b>$${tiersFor(kids[0]?.base || 4.6).slice(-1)[0].price}</b><span>From / pc</span></div>
      </div>
    </div>
    <div class="hero__visual">
      <div class="hero__stage">
        <div class="hero__caps">
          ${heroCaps[0] ? `<div class="hero__cap hero__cap--main"><img src="${capImg(heroCaps[0].slug)}" alt="${esc(heroCaps[0].name)}" width="900" height="760" fetchpriority="high" /></div>` : ''}
          ${heroCaps[1] ? `<div class="hero__cap hero__cap--left"><img src="${capImg(heroCaps[1].slug)}" alt="${esc(heroCaps[1].name)}" loading="lazy" /></div>` : ''}
          ${heroCaps[2] ? `<div class="hero__cap hero__cap--right"><img src="${capImg(heroCaps[2].slug)}" alt="${esc(heroCaps[2].name)}" loading="lazy" /></div>` : ''}
        </div>
        <div class="hero__note">Sample <b>$${site.commercial.sampleFee}</b> · credited at ${site.commercial.sampleRefundAt} pcs</div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'The builds',
      title: `${kids.length} ${kids.length === 1 ? 'build' : 'builds'} in ${c.short.toLowerCase()}`,
      text: 'Every build below is cut, embroidered and sewn in the same 420 m² workshop. Each has its own 10-pc minimum, and they ship together in one carton.',
    })}
    <div class="card-grid">${kids.map((p, i) => productCard(p, { eager: i < 3 })).join('')}</div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:58px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:18px">What you are buying</h2>
        ${c.intro.map((t) => `<p style="color:var(--ink-soft)">${esc(t)}</p>`).join('')}
        <ul class="checklist mt-3">
          ${c.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
        </ul>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:18px">Compare the builds</h2>
        ${dataTable({
          caption: 'Unit price at 10 pcs and at 1,000 pcs, USD',
          head: ['Build', '10 pcs', '1,000+', 'Sizes', 'Best for'],
          rows: kids.map((p) => {
            const t = tiersFor(p.base);
            return [
              `<a href="${p.path}">${esc(p.name)}</a>`,
              `$${t[0].price}`,
              `$${t[t.length - 1].price}`,
              esc(p.sizeRows.map((r) => r.label).slice(0, 3).join(' · ')) + (p.sizeRows.length > 3 ? ' · …' : ''),
              esc(p.bestFor),
            ];
          }),
        })}
        <p class="small muted mt-2">Prices are for one front embroidery in up to 12 thread colours. Patches, prints and additional positions are quoted per artwork.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2" style="padding-top:0">
  <div class="wrap narrow-copy">
    ${faqBlock(c.faqs, { title: `${c.name} — buyer questions` })}
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Keep looking',
      title: 'Other categories.',
      link: '/shop/',
      linkLabel: 'All styles',
    })}
    <div class="cat-tiles">
      ${CATEGORIES.filter((x) => x.id !== c.id)
        .slice(0, 3)
        .map((x) => {
          const first = childrenOf(x.id)[0];
          return `<a class="cat-tile" href="/${x.id}/">
          <div class="cat-tile__media">${first ? `<img src="${capImg(first.slug)}" alt="${esc(x.name)}" loading="lazy" />` : ''}</div>
          <div class="cat-tile__body">
            <span class="cat-tile__meta">${esc(x.eyebrow)}</span>
            <h3>${esc(x.name)}</h3>
            <span class="cat-tile__go">View category ${ICON.arrow}</span>
          </div>
        </a>`;
        })
        .join('')}
    </div>
  </div>
</section>

${ctaBand({})}
`;

  return page({
    url: `/${c.id}/`,
    title: c.serp,
    description: c.desc,
    active: isCustom ? 'Custom' : 'Shop',
    body,
    ogImage: heroCaps[0] ? `/assets/img/og/${heroCaps[0].slug}.png` : site.ogDefault,
    jsonLd: [
      itemListSchema({ name: c.name, items: kids, url: `/${c.id}/` }),
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: c.name, href: `/${c.id}/` }]),
      faqSchema(c.faqs),
    ],
  });
}
