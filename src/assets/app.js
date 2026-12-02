/* ==========================================================================
   RAYMARK — quote-list interaction layer.
   No framework, no dependencies, no network calls. The "cart" is a quote list
   stored in localStorage on the visitor's own device.
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'raymark-quote-v1';
  var TIERS = [
    { qty: 10, factor: 1.25 },
    { qty: 50, factor: 1 },
    { qty: 100, factor: 0.95 },
    { qty: 500, factor: 0.86 },
    { qty: 1000, factor: 0.78 },
  ];
  var WA = '8615954358307';
  var EMAIL = 'info@raymarkhat.com';
  var SITE = 'https://raymarkhat.com';
  // set per page by the generator so assets resolve at the domain root and
  // under a project path such as /raymark/
  var BASE = (document.querySelector('meta[name="rm-base"]') || {}).content || './';

  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };
  var money = function (n) {
    return (
      '$' +
      (Math.round(n * 100) / 100).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  };
  var num = function (n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  function factorFor(qty) {
    var f = TIERS[0].factor;
    for (var i = 0; i < TIERS.length; i++) if (qty >= TIERS[i].qty) f = TIERS[i].factor;
    return f;
  }
  function unitFor(base, qty) {
    return Math.round(base * factorFor(qty) * 100) / 100;
  }

  /* ---------------------------------------------------------------- storage */
  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return [];
      var list = JSON.parse(raw);
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }
  function save(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) {
      /* private mode: the list still works for this page view */
    }
    paintCount();
    document.dispatchEvent(new CustomEvent('quote:change', { detail: list }));
  }

  function paintCount() {
    var list = read();
    var n = list.reduce(function (a, i) {
      return a + i.qty;
    }, 0);
    $$('[data-cart-count]').forEach(function (el) {
      el.textContent = String(n);
      if (n === 0) el.setAttribute('data-empty', 'true');
      else el.removeAttribute('data-empty');
    });
  }

  function toast(msg) {
    var el = $('[data-toast]');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      el.classList.remove('is-on');
    }, 2600);
  }

  /* ----------------------------------------------------------------- header */
  function header() {
    var head = $('#siteHead');
    if (!head) return;
    var onScroll = function () {
      if (window.scrollY > 8) head.classList.add('is-stuck');
      else head.classList.remove('is-stuck');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var toggle = $('[data-nav-toggle]');
    var drawer = $('#drawer');
    if (toggle && drawer) {
      var open = function () {
        drawer.hidden = false;
        drawer.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        toggle.setAttribute('aria-expanded', 'true');
        var first = drawer.querySelector('.drawer__close');
        if (first) first.focus();
      };
      var close = function () {
        drawer.hidden = true;
        drawer.classList.remove('is-open');
        document.body.style.overflow = '';
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      };
      toggle.addEventListener('click', open);
      $$('[data-drawer-close]', drawer).forEach(function (b) {
        b.addEventListener('click', close);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !drawer.hidden) close();
      });
    }
  }

  /* ------------------------------------------------------------------- shop */
  function shop() {
    var grid = $('[data-shop-grid]');
    if (!grid) return;
    var items = $$('[data-item]', grid);
    var chips = $$('[data-filter]');
    var search = $('[data-shop-search]');
    var count = $('[data-shop-count]');
    var empty = $('[data-shop-empty]');
    var active = 'all';
    var q = '';

    if (search) {
      var params = new URLSearchParams(location.search);
      if (params.get('q')) {
        q = params.get('q').toLowerCase();
        search.value = params.get('q');
      }
    }

    function apply() {
      var shown = 0;
      items.forEach(function (it) {
        var okCat = active === 'all' || it.getAttribute('data-cat') === active;
        var okQ = !q || it.getAttribute('data-search').indexOf(q) > -1;
        var show = okCat && okQ;
        it.hidden = !show;
        if (show) shown++;
      });
      if (count) count.textContent = shown + (shown === 1 ? ' style' : ' styles');
      if (empty) empty.hidden = shown !== 0;
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        active = chip.getAttribute('data-filter');
        chips.forEach(function (c) {
          c.setAttribute('aria-pressed', String(c === chip));
        });
        apply();
      });
    });
    if (search) {
      search.addEventListener('input', function () {
        q = search.value.trim().toLowerCase();
        apply();
      });
      var searchForm = search.closest('form');
      if (searchForm) {
        searchForm.addEventListener('submit', function (e) {
          e.preventDefault();
          q = search.value.trim().toLowerCase();
          apply();
        });
      }
    }
    apply();
  }

  /* --------------------------------------------------------------- product */
  function product() {
    var buybox = $('[data-buybox]');
    var gallery = $('.gallery');
    if (!buybox) return;

    var base = parseFloat(buybox.getAttribute('data-base'));
    var slug = buybox.getAttribute('data-slug');
    var name = buybox.getAttribute('data-name');
    var qtyInput = $('[data-qty-input]', buybox);
    var totalEl = $('[data-total]', buybox);
    var unitEl = $('[data-unit]', buybox);
    var colorEl = $('[data-color-name]');
    var sizeEl = $('[data-size-name]');
    var waBtn = $('[data-product-wa]');
    var mailBtn = $('[data-product-mail]');
    var state = { color: '', size: '' };

    var firstColor = $('[data-opt-color] .swatch');
    if (firstColor) state.color = firstColor.getAttribute('data-color');
    var firstSize = $('[data-opt-size] .size');
    if (firstSize) state.size = firstSize.getAttribute('data-size');
    if (colorEl && state.color) colorEl.textContent = state.color;
    if (sizeEl && state.size) sizeEl.textContent = state.size;

    function sync() {
      var qty = Math.max(10, parseInt(qtyInput.value, 10) || 10);
      var unit = unitFor(base, qty);
      if (totalEl) totalEl.textContent = money(unit * qty);
      if (unitEl) unitEl.textContent = money(unit) + ' / pc';
      $$('.tier-table [data-tier]', document).forEach(function (row) {
        var t = parseInt(row.getAttribute('data-tier'), 10);
        if (t === qty || (qty >= 1000 && t === 1000)) row.setAttribute('data-active', 'true');
        else row.removeAttribute('data-active');
      });
      syncLinks();
    }

    function productMessage() {
      var qty = Math.max(10, parseInt(qtyInput.value, 10) || 10);
      var unit = unitFor(base, qty);
      var canon = (document.querySelector('link[rel="canonical"]') || {}).href || '';
      return (
        'Hi Raymark, I am interested in the ' + name + '.\n' +
        'Colour: ' + (state.color || '—') + ' · Size: ' + (state.size || '—') + ' · Qty: ' + qty + ' pcs\n' +
        'Indicative price: ' + money(unit) + ' / pc = ' + money(unit * qty) + '\n' +
        (canon ? 'Page: ' + canon : '')
      );
    }

    function syncLinks() {
      var text = productMessage();
      if (waBtn) waBtn.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
      if (mailBtn)
        mailBtn.href =
          'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Quote: ' + name) + '&body=' + encodeURIComponent(text);
    }

    function wireQty(btn) {
      btn.addEventListener('click', function () {
        var step = parseInt(btn.getAttribute('data-qty'), 10);
        var v = Math.max(10, (parseInt(qtyInput.value, 10) || 10) + step * 10);
        qtyInput.value = String(v);
        sync();
      });
    }
    $$('[data-qty]', buybox).forEach(wireQty);
    qtyInput.addEventListener('input', sync);
    qtyInput.addEventListener('change', function () {
      if ((parseInt(qtyInput.value, 10) || 0) < 10) qtyInput.value = '10';
      sync();
    });

    $$('[data-opt-color] .swatch').forEach(function (btn) {
      btn.addEventListener('click', function () {
        $$('[data-opt-color] .swatch').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        state.color = btn.getAttribute('data-color');
        if (colorEl) colorEl.textContent = state.color;
        sync();
      });
    });
    $$('[data-opt-size] .size').forEach(function (btn) {
      btn.addEventListener('click', function () {
        $$('[data-opt-size] .size').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        state.size = btn.getAttribute('data-size');
        if (sizeEl) sizeEl.textContent = state.size;
        sync();
      });
    });

    var addBtn = $('[data-add]', buybox);
    if (addBtn) {
      var addDefaultHTML = addBtn.innerHTML;
      addBtn.addEventListener('click', function () {
        var qty = Math.max(10, parseInt(qtyInput.value, 10) || 10);
        var list = read();
        var existing = null;
        for (var i = 0; i < list.length; i++) {
          if (list[i].slug === slug && list[i].color === state.color && list[i].size === state.size) existing = list[i];
        }
        if (existing) {
          existing.qty += qty;
        } else {
          list.push({
            slug: slug,
            name: name,
            color: state.color,
            size: state.size,
            qty: qty,
            base: base,
            path: location.pathname,
          });
        }
        save(list);
        toast(name + ' added to your quote list');
        addBtn.textContent = 'Added — view quote list';
        setTimeout(function () {
          addBtn.innerHTML = addDefaultHTML;
        }, 2200);
      });
    }

    if (gallery) {
      var main = $('[data-gallery-main]', gallery);
      $$('.thumb', gallery).forEach(function (btn) {
        btn.addEventListener('click', function () {
          $$('.thumb', gallery).forEach(function (b) {
            b.setAttribute('aria-pressed', String(b === btn));
          });
          if (main) {
            main.src = $('img', btn).src;
            main.alt = $('img', btn).alt;
          }
        });
      });
    }

    sync();
  }

  /* ------------------------------------------------------------- DDP slider */
  function estimators() {
    var ranges = $$('[data-ddp-range]');
    if (!ranges.length) return;
    var points = [
      { qty: 10, usd: 68 },
      { qty: 100, usd: 182 },
      { qty: 500, usd: 862 },
    ];
    function estimate(q) {
      if (q <= 10) return 68;
      if (q >= 500) {
        var per = (862 - 182) / 400;
        return Math.round(862 + (q - 500) * per);
      }
      for (var i = 0; i < points.length - 1; i++) {
        var a = points[i];
        var b = points[i + 1];
        if (q >= a.qty && q <= b.qty) {
          return Math.round(a.usd + ((b.usd - a.usd) * (q - a.qty)) / (b.qty - a.qty));
        }
      }
      return 862;
    }
    ranges.forEach(function (range) {
      var wrap = range.closest('[data-ddp-readout]') || range.parentElement;
      var out = wrap.querySelector('[data-ddp-readout]') || document.querySelector('[data-ddp-readout]');
      var total = out.querySelector('[data-ddp-total]');
      var qtyEl = out.querySelector('[data-ddp-qty]');
      var unit = out.querySelector('[data-ddp-unit]');
      function paint() {
        var q = parseInt(range.value, 10);
        var est = estimate(q);
        total.textContent = '$' + num(est);
        qtyEl.textContent = num(q);
        unit.textContent = '$' + (est / q).toFixed(2);
      }
      range.addEventListener('input', paint);
      paint();
    });
  }

  /* ----------------------------------------------------------- contact form */
  function quoteForm() {
    var form = $('[data-quote-form]');
    if (!form) return;
    function message() {
      var f = form.elements;
      var lines = [
        'Hi Raymark, I would like a quote.',
        '',
        'Name: ' + (f.name.value || '—'),
        'Company: ' + (f.company.value || '—'),
        'Email: ' + (f.email.value || '—'),
        'Location: ' + (f.location.value || '—'),
        'Topic: ' + f.topic.value,
        'Quantity: ' + (f.qty.value || '—') + ' pcs',
        '',
        'Details:',
        f.details.value || '—',
      ];
      return lines.join('\n');
    }
    var waBtn = $('[data-quote-wa]');
    var mailBtn = $('[data-quote-mail]');
    if (waBtn) {
      waBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(message()), '_blank', 'noopener');
      });
    }
    if (mailBtn) {
      mailBtn.addEventListener('click', function () {
        location.href =
          'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Custom cap inquiry — ' + (form.elements.company.value || form.elements.name.value || 'new')) + '&body=' + encodeURIComponent(message());
      });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(message()), '_blank', 'noopener');
    });

    // arriving from the quote list "Copy" button: prefill the brief
    try {
      var pending = sessionStorage.getItem('raymark-quote-prefill');
      if (pending) {
        sessionStorage.removeItem('raymark-quote-prefill');
        var details = form.elements.details;
        if (details && !details.value) {
          details.value = pending;
          details.dispatchEvent(new Event('input', { bubbles: true }));
        }
        var nameField = form.elements.name;
        if (nameField && !nameField.value) nameField.focus({ preventScroll: true });
      }
    } catch (e) {
      /* storage blocked */
    }
  }

  /* ------------------------------------------------------------------- cart */
  function cart() {
    var root = $('[data-cart-root]');
    if (!root) return;
    var listEl = $('[data-cart-list]', root);
    var emptyEl = $('[data-cart-empty]', root);
    var summary = $('[data-cart-summary]');
    var summaryBody = $('[data-cart-summary-body]');
    var waLink = $('[data-cart-wa]');
    var mailLink = $('[data-cart-mail]');
    var copyBtn = $('[data-cart-copy]');
    var shipInput = $('#ship-to');
    var dateInput = $('#need-by');

    function lineTotal(i) {
      return unitFor(i.base, i.qty) * i.qty;
    }
    function goods(list) {
      return list.reduce(function (a, i) {
        return a + lineTotal(i);
      }, 0);
    }

    function detail(list) {
      var total = goods(list);
      var out = ['Hi Raymark, here is my quote request:', ''];
      list.forEach(function (i, n) {
        var unit = unitFor(i.base, i.qty);
        out.push(n + 1 + ') ' + i.name + ' — ' + i.color + ' / ' + i.size);
        out.push('   Qty ' + i.qty + ' pcs · ' + money(unit) + '/pc = ' + money(unit * i.qty));
      });
      out.push('');
      out.push('Estimated goods total: ' + money(total));
      if (shipInput && shipInput.value) out.push('Ship to: ' + shipInput.value);
      out.push('Please quote DDP freight' + (shipInput && shipInput.value ? ' to that address' : ' to my address') + '.');
      if (dateInput && dateInput.value) out.push('Needed by: ' + dateInput.value);
      out.push('');
      out.push('(Prices from raymarkhat.com — please confirm against my artwork.)');
      return out.join('\n');
    }

    function render() {
      var list = read();
      paintCount();
      if (!list.length) {
        if (emptyEl) emptyEl.hidden = false;
        if (listEl) listEl.hidden = true;
        if (summary) summary.hidden = true;
        return;
      }
      if (emptyEl) emptyEl.hidden = true;
      if (listEl) listEl.hidden = false;
      if (summary) summary.hidden = false;

      listEl.innerHTML = list
        .map(function (i, n) {
          var unit = unitFor(i.base, i.qty);
          return (
            '<div class="cart-row" data-row="' + n + '">' +
            '<div class="cart-row__media"><a href="' + i.path + '"><img src="' + BASE + 'assets/img/caps/' + i.slug + '-front-cut.svg" alt="' + esc(i.name) + '" width="120" height="101" loading="lazy" /></a></div>' +
            '<div class="cart-row__body"><a class="cart-row__name" href="' + i.path + '">' + esc(i.name) + '</a>' +
            '<p class="small muted">' + esc(i.color) + ' · ' + esc(i.size) + '</p>' +
            '<div class="cart-row__qty"><button type="button" data-step="-1" data-i="' + n + '" aria-label="Decrease quantity">−</button>' +
            '<input type="number" min="10" step="10" value="' + i.qty + '" data-qty="' + n + '" aria-label="Quantity for ' + esc(i.name) + '" />' +
            '<button type="button" data-step="1" data-i="' + n + '" aria-label="Increase quantity">+</button></div></div>' +
            '<div class="cart-row__right"><b>' + money(unit * i.qty) + '</b><span class="small muted">' + money(unit) + '/pc</span>' +
            '<button class="cart-remove" type="button" data-remove="' + n + '">Remove</button></div>' +
            '</div>'
          );
        })
        .join('');

      $$('[data-remove]', listEl).forEach(function (b) {
        b.addEventListener('click', function () {
          var l = read();
          l.splice(parseInt(b.getAttribute('data-remove'), 10), 1);
          save(l);
          render();
          toast('Removed');
        });
      });
      $$('[data-step]', listEl).forEach(function (b) {
        b.addEventListener('click', function () {
          var l = read();
          var idx = parseInt(b.getAttribute('data-i'), 10);
          var step = parseInt(b.getAttribute('data-step'), 10);
          l[idx].qty = Math.max(10, l[idx].qty + step * 10);
          save(l);
          render();
        });
      });
      $$('[data-qty]', listEl).forEach(function (input) {
        input.addEventListener('change', function () {
          var l = read();
          var idx = parseInt(input.getAttribute('data-qty'), 10);
          var v = parseInt(input.value, 10) || 10;
          l[idx].qty = Math.max(10, v);
          save(l);
          render();
        });
      });

      var total = goods(list);
      var units = list.reduce(function (a, i) {
        return a + i.qty;
      }, 0);
      summaryBody.innerHTML =
        '<table class="tier-table"><tbody>' +
        list
          .map(function (i) {
            return '<tr><td>' + esc(i.name) + '<br /><span class="small muted">' + esc(i.color) + ' · ' + esc(i.size) + ' · ' + i.qty + ' pcs</span></td><td>' + money(lineTotal(i)) + '</td></tr>';
          })
          .join('') +
        '<tr><td><strong>' + units + ' caps, goods total</strong></td><td><strong>' + money(total) + '</strong></td></tr>' +
        '</tbody></table>' +
        '<p class="small muted" style="margin-top:10px">Freight not included — we quote DDP on the packed carton count. Sample fee USD 30 per style, credited at 200 pcs.</p>';

      var text = detail(list);
      if (waLink) waLink.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
      if (mailLink)
        mailLink.href =
          'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Quote request — ' + units + ' custom caps') + '&body=' + encodeURIComponent(text);
      if (copyBtn) copyBtn.setAttribute('data-copy-text', text);
    }

    function esc(s) {
      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    document.addEventListener('quote:change', render);
    if (shipInput) shipInput.addEventListener('input', render);
    if (dateInput) dateInput.addEventListener('input', render);

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = copyBtn.getAttribute('data-copy-text') || '';
        var go = function (ok) {
          try {
            sessionStorage.setItem('raymark-quote-prefill', text);
          } catch (e) {
            /* storage may be blocked; the form still opens */
          }
          toast(ok ? 'Copied — opening the quote form…' : 'Opening the quote form…');
          setTimeout(function () {
            window.location.href = BASE + 'contact/';
          }, 700);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            function () {
              go(true);
            },
            function () {
              fallback(text);
            }
          );
        } else {
          fallback(text);
        }
        function fallback(t) {
          var ta = document.createElement('textarea');
          ta.value = t;
          ta.setAttribute('readonly', '');
          ta.style.position = 'absolute';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          var ok = false;
          try {
            ok = document.execCommand('copy');
          } catch (e) {
            ok = false;
          }
          document.body.removeChild(ta);
          go(ok);
        }
      });
    }

    render();
  }

  /* -------------------------------------------------------------------- init */
  function init() {
    header();
    shop();
    product();
    estimators();
    quoteForm();
    cart();
    paintCount();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
