import { capSvg } from './cap-svg.mjs';

const DEFAULT_ART = {
  shape: 'baseball',
  crown: '#1b2a44',
  brim: '#1b2a44',
  accent: '#f4f1e8',
  stitch: '#c3a97e',
  bg: '#efe8d7',
  mark: 'RAYMARK',
};

const FLAT_SHAPES = new Set(['bucket', 'visor', 'beret', 'cowboy']);

export function artFor(product) {
  return { ...DEFAULT_ART, ...(product.art || {}) };
}

export function viewsFor(product) {
  const art = artFor(product);
  return FLAT_SHAPES.has(art.shape) ? ['front', 'detail'] : ['front', 'side', 'top', 'detail'];
}

export function svgFor(product, view = 'front', { transparent = false } = {}) {
  const art = artFor(product);
  const opts = {
    uid: product.slug.replace(/[^a-z0-9]/g, '').slice(0, 8) + view[0] + (transparent ? 't' : ''),
    label: `${product.name} — ${view} view`,
    transparent,
  };
  const flat = ['bucket', 'visor', 'beret', 'cowboy'].includes(art.shape);
  if (transparent) {
    const small = ['baby', 'kidsCap', 'kidsBucket'].includes(product.sizeKey);
    opts.zoom = small ? 1.42 : flat ? 1.18 : 1.3;
  }
  return capSvg(art, view, opts);
}
