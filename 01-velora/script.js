/* VELORA — script.js */
(function () {
  'use strict';

  /* ---------- Data ---------- */
  var COLORS = {
    sage: ['Sage', '#9cae94'], cream: ['Cream', '#efe4cf'], pink: ['Blush Pink', '#f0b6bd'],
    lilac: ['Lilac', '#b9a6d8'], blue: ['Cornflower', '#6f93d6'], black: ['Black', '#1f1a17'],
    olive: ['Olive', '#5b6240'], rose: ['Dusty Rose', '#c79aa6'], beige: ['Beige', '#cdb79a'],
    ivory: ['Ivory', '#fbf7f0'], brown: ['Cocoa', '#5a3b2a'], indigo: ['Indigo', '#4a6285']
  };
  var CLOTHING = ['XS', 'S', 'M', 'L', 'XL'];
  var JEANS = ['26', '28', '30', '32', '34'];

  var PRODUCTS = [
    { id: 1, name: 'Sage Belted Shirt Dress', cat: 'Dresses', price: 3199, orig: 3999, img: 'dress-sage-shirt', isNew: true, colors: ['sage', 'cream', 'black'], sizes: CLOTHING, tags: 'shirt midi belted linen office', desc: 'A notch-collar midi in a soft linen-look weave, finished with wooden-effect buttons, a self-tie belt and a full swing skirt with side pockets.' },
    { id: 2, name: 'Cream Halter Maxi Dress', cat: 'Dresses', price: 3799, orig: null, img: 'dress-cream-maxi', isNew: true, colors: ['cream', 'beige', 'black'], sizes: CLOTHING, tags: 'maxi halter lace seersucker resort', desc: 'An airy halter maxi in textured cotton with a gathered tier and a scalloped lace hem. Effortless from beach to brunch.' },
    { id: 3, name: 'Blush Tiered Organza Dress', cat: 'Dresses', price: 4999, orig: 6499, img: 'dress-pink-organza', isNew: true, colors: ['pink', 'lilac', 'cream'], sizes: CLOTHING, tags: 'tiered organza occasion party maxi', desc: 'Layered, floaty organza tiers over a fitted V-neck bodice with adjustable straps — made for celebrations.' },
    { id: 4, name: 'Lilac Wrap Dress', cat: 'Dresses', price: 2799, orig: null, img: 'dress-lilac-wrap', isNew: false, colors: ['lilac', 'cream', 'black'], sizes: CLOTHING, tags: 'wrap midi tie work', desc: 'A flattering faux-wrap silhouette with a tulip hem, short sleeves and a side tie that defines the waist.' },
    { id: 5, name: 'Cornflower Floral Mini Dress', cat: 'Dresses', price: 1899, orig: 2499, img: 'dress-blue-floral', isNew: false, colors: ['blue', 'cream'], sizes: CLOTHING, tags: 'floral mini summer ditsy cami', desc: 'A ditsy floral mini with slim straps and a flared skirt. Light, easy and made for sunny days.' },
    { id: 6, name: 'Rosebud Puff Sleeve Midi', cat: 'Dresses', price: 3999, orig: 4999, img: 'dress-floral-puff', isNew: true, colors: ['cream', 'rose'], sizes: CLOTHING, tags: 'floral puff sleeve midi romantic square neck', desc: 'A romantic square-neck midi with pleated bodice, balloon sleeves and a tiny rosebud print on soft cream.' },
    { id: 7, name: 'Pink Tiered Strapless Gown', cat: 'Dresses', price: 5499, orig: null, img: 'dress-pink-tiered', isNew: false, colors: ['pink', 'ivory'], sizes: CLOTHING, tags: 'tiered strapless maxi slit gown occasion', desc: 'A statement strapless maxi with cascading ruffle tiers and a high side slit. Pure movement.' },
    { id: 8, name: 'Asymmetric One-Shoulder Top', cat: 'Tops', price: 1499, orig: null, img: 'top-black-one-shoulder', isNew: true, colors: ['black', 'brown'], sizes: CLOTHING, tags: 'one-shoulder asymmetric evening black', desc: 'A sleek one-shoulder top in fluid stretch crepe with subtle side gathering and an asymmetric hem.' },
    { id: 9, name: 'Cream Ruched Puff-Sleeve Top', cat: 'Tops', price: 1299, orig: 1699, img: 'top-cream-puff', isNew: true, colors: ['cream', 'black'], sizes: CLOTHING, tags: 'puff sleeve ruched cropped textured', desc: 'A cropped V-neck top in crinkle-textured fabric with a ruched centre front and voluminous puff sleeves.' },
    { id: 10, name: 'Sage Ruffle Strap Top', cat: 'Tops', price: 999, orig: 1399, img: 'top-green-ruffle', isNew: false, colors: ['sage', 'cream', 'rose'], sizes: CLOTHING, tags: 'ruffle square neck sleeveless', desc: 'A square-neck sleeveless top with generous gathered ruffle straps. Pair with denim or tailoring.' },
    { id: 11, name: 'Linen One-Shoulder Top', cat: 'Tops', price: 1799, orig: null, img: 'top-black-linen', isNew: true, colors: ['black', 'beige'], sizes: CLOTHING, tags: 'one-shoulder linen asymmetric black', desc: 'Structured linen-blend one-shoulder top with a sharp diagonal hem. Wear it with matching wide-leg trousers.' },
    { id: 12, name: 'Olive Ribbed Ruffle Tank', cat: 'Tops', price: 799, orig: 999, img: 'top-olive-ruffle', isNew: false, colors: ['olive', 'black', 'cream'], sizes: CLOTHING, tags: 'ribbed tank ruffle square neck', desc: 'A fitted ribbed tank with a square neckline and delicate ruffle trims — an everyday essential.' },
    { id: 13, name: 'Dusty Rose Cowl Halter Top', cat: 'Tops', price: 1599, orig: null, img: 'top-pink-halter', isNew: true, colors: ['rose', 'black', 'beige'], sizes: CLOTHING, tags: 'halter cowl neck satin drape', desc: 'A draped cowl-neck halter with an asymmetric hem and a fluid, satin-like fall.' },
    { id: 14, name: 'Vintage Wide-Leg Jeans', cat: 'Jeans', price: 2499, orig: 2999, img: 'top-pink-halter', pos: '50% 88%', isNew: true, colors: ['indigo'], sizes: JEANS, tags: 'wide-leg denim high waist', desc: 'Relaxed high-rise wide-leg jeans in a washed mid-blue rigid denim. Full length with a clean raw-edge-free hem.' },
    { id: 15, name: 'Linen Shirt & Trouser Co-ord', cat: 'Co-ord Sets', price: 4299, orig: 5299, img: 'cat-coord', isNew: true, colors: ['cream', 'beige'], sizes: CLOTHING, tags: 'linen shirt trousers set matching', desc: 'A relaxed linen-blend shirt with matching pleated wide-leg trousers. Wear together or mix with the rest of your wardrobe.' }
  ];

  var INFO = {
    shipping: ['Shipping Information', '<p>We ship across India. Orders are dispatched within 1–2 business days.</p><ul><li>Standard delivery: 3–7 business days</li><li>Free shipping on orders above ₹1,999</li><li>A flat ₹99 fee applies to smaller orders</li></ul>'],
    returns: ['Return Policy', '<p>Not completely in love? Return unworn items with tags within 7 days of delivery for a refund or exchange.</p><ul><li>Items must be unwashed and in original packaging</li><li>Refunds are processed within 5–7 business days</li><li>Accessories and sale items are final sale where marked</li></ul>'],
    contact: ['Contact Us', '<p>Our style team is happy to help with sizing, orders and styling.</p><ul><li>Email: <a href="mailto:hello@velora.example">hello@velora.example</a></li><li>Hours: Mon–Sat, 10am–7pm IST</li></ul>']
  };

  /* ---------- Helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var inr = function (n) { return '₹' + n.toLocaleString('en-IN'); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var byId = function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; };
  var imgSrc = function (p) { return 'assets/' + p.img + '.jpg'; };
  var discount = function (p) { return p.orig ? Math.round((1 - p.price / p.orig) * 100) : 0; };

  function load(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : fallback; } catch (e) { return fallback; }
  }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* storage unavailable */ } }

  /* ---------- State ---------- */
  var cart = load('velora_cart', []).filter(function (i) { return byId(i.id); });
  var wish = load('velora_wish', []).filter(function (id) { return byId(id); });
  var filter = { cat: 'All', q: '', sort: 'featured' };
  var modalState = { id: null, color: null, size: null, qty: 1 };
  var lastFocus = null;

  /* ---------- Toasts ---------- */
  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    $('#toasts').appendChild(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 450); }, 2600);
  }

  /* ---------- Product cards ---------- */
  function cardHTML(p) {
    var d = discount(p), inWish = wish.indexOf(p.id) > -1;
    var pos = p.pos ? ' style="object-position:' + p.pos + '"' : '';
    return '<article class="p-card" data-id="' + p.id + '">' +
      '<div class="p-media">' +
      (p.isNew ? '<span class="tag">New</span>' : '') +
      (d ? '<span class="tag sale">−' + d + '%</span>' : '') +
      '<button class="wish-btn" data-action="wish" aria-pressed="' + inWish + '" aria-label="' + (inWish ? 'Remove ' : 'Add ') + esc(p.name) + (inWish ? ' from' : ' to') + ' wishlist"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.6-9-9.2C1.6 7.4 3.7 4 7 4c2 0 3.500 1.100 5 3 1.500-1.900 3-3 5-3 3.300 0 5.400 3.400 4 6.800-2 4.600-9 9.200-9 9.200z"/></svg></button>' +
      '<button class="p-media-btn" data-action="view" aria-label="View details: ' + esc(p.name) + '"><img loading="lazy" src="' + imgSrc(p) + '" alt="' + esc(p.name) + '"' + pos + '></button>' +
      '<div class="p-actions"><button data-action="view">Quick View</button><button data-action="add">Add to Bag</button></div>' +
      '</div>' +
      '<div class="p-info"><p class="p-cat">' + esc(p.cat) + '</p><h3 class="p-name">' + esc(p.name) + '</h3>' + priceHTML(p) + '</div></article>';
  }
  function priceHTML(p) {
    var d = discount(p);
    return '<div class="price-row"><span class="now">' + inr(p.price) + '</span>' +
      (p.orig ? '<span class="was">' + inr(p.orig) + '</span><span class="off">' + d + '% off</span>' : '') + '</div>';
  }

  function renderNew() {
    $('#newGrid').innerHTML = PRODUCTS.filter(function (p) { return p.isNew; }).slice(0, 8).map(cardHTML).join('');
  }

  function renderChips() {
    var cats = ['All', 'Dresses', 'Tops', 'Jeans', 'Ethnic Wear', 'Co-ord Sets', 'Accessories'];
    $('#chips').innerHTML = cats.map(function (c) {
      return '<button type="button" class="chip" data-chip="' + c + '" aria-pressed="' + (filter.cat === c) + '">' + c + '</button>';
    }).join('');
  }

  function getFiltered() {
    var q = filter.q.trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      var okCat = filter.cat === 'All' || p.cat === filter.cat;
      var hay = (p.name + ' ' + p.cat + ' ' + p.tags).toLowerCase();
      var okQ = !q || q.split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
      return okCat && okQ;
    });
    if (filter.sort === 'low') list.sort(function (a, b) { return a.price - b.price; });
    else if (filter.sort === 'high') list.sort(function (a, b) { return b.price - a.price; });
    else if (filter.sort === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return list;
  }

  function renderShop() {
    var list = getFiltered();
    $('#shopGrid').innerHTML = list.map(cardHTML).join('');
    var empty = $('#shopEmpty');
    empty.hidden = list.length > 0;
    $('#shopGrid').hidden = list.length === 0;
    if (!list.length) {
      var q = filter.q.trim();
      if (q) { $('#emptyTitle').textContent = 'No results for “' + q + '”'; $('#emptyText').textContent = 'Check the spelling or try a broader term.'; }
      else { $('#emptyTitle').textContent = filter.cat + ' — arriving soon'; $('#emptyText').textContent = 'This collection is being finished. Explore our other pieces in the meantime.'; }
    }
    var parts = [];
    if (filter.cat !== 'All') parts.push(filter.cat);
    if (filter.q.trim()) parts.push('“' + filter.q.trim() + '”');
    $('#resultMeta').textContent = list.length + (list.length === 1 ? ' piece' : ' pieces') + (parts.length ? ' · ' + parts.join(' · ') : '');
    $('#sortSelect').value = filter.sort;
    if ($('#searchInput').value !== filter.q) $('#searchInput').value = filter.q;
    renderChips();
  }

  function refreshCards() { renderNew(); renderShop(); }

  function goShop() {
    var el = $('#shop');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  /* ---------- Wishlist ---------- */
  function toggleWish(id) {
    var i = wish.indexOf(id), p = byId(id);
    if (i > -1) { wish.splice(i, 1); toast('Removed from wishlist'); }
    else { wish.push(id); toast('Saved “' + p.name + '” to wishlist'); }
    save('velora_wish', wish);
    updateWishUI(); refreshCards();
    if (modalState.id === id) syncModalWish();
  }
  function updateWishUI() {
    var b = $('#wishCount');
    b.textContent = wish.length; b.hidden = wish.length === 0;
    var body = $('#wishBody');
    if (!wish.length) {
      body.innerHTML = '<div class="d-empty"><h4>Your wishlist is empty</h4><p>Tap the heart on any piece to save it here.</p><button class="btn btn-dark btn-sm" data-close data-goto="shop">Browse the collection</button></div>';
      return;
    }
    body.innerHTML = wish.map(function (id) {
      var p = byId(id);
      return '<div class="line-item" data-id="' + id + '"><img src="' + imgSrc(p) + '" alt="' + esc(p.name) + '"' + (p.pos ? ' style="object-position:' + p.pos + '"' : '') + '>' +
        '<div><p class="li-name">' + esc(p.name) + '</p><p class="li-meta">' + esc(p.cat) + '</p><p class="li-price">' + inr(p.price) + '</p>' +
        '<button class="btn btn-dark btn-sm" data-action="view" style="margin-top:10px;padding:9px 16px">View</button></div>' +
        '<div class="li-side"><button class="li-remove" data-action="wish" aria-label="Remove ' + esc(p.name) + ' from wishlist">Remove</button></div></div>';
    }).join('');
  }

  /* ---------- Cart ---------- */
  function cartKey(id, size, color) { return id + '|' + size + '|' + color; }
  function addToCart(id, size, color, qty) {
    var key = cartKey(id, size, color), found = cart.filter(function (i) { return i.key === key; })[0];
    if (found) found.qty = Math.min(10, found.qty + qty);
    else cart.push({ key: key, id: id, size: size, color: color, qty: qty });
    save('velora_cart', cart); updateCartUI();
  }
  function cartTotals() {
    var count = 0, sub = 0;
    cart.forEach(function (i) { count += i.qty; sub += byId(i.id).price * i.qty; });
    return { count: count, sub: sub };
  }
  function updateCartUI() {
    var t = cartTotals();
    $('#cartCount').textContent = t.count;
    $('#cartCount').hidden = t.count === 0;
    var body = $('#cartBody'), foot = $('#cartFoot');
    if (!cart.length) {
      body.innerHTML = '<div class="d-empty"><h4>Your bag is empty</h4><p>Discover pieces you’ll love wearing.</p><button class="btn btn-dark btn-sm" data-close data-goto="shop">Start shopping</button></div>';
      foot.hidden = true; return;
    }
    foot.hidden = false;
    body.innerHTML = cart.map(function (i) {
      var p = byId(i.id), c = COLORS[i.color] ? COLORS[i.color][0] : i.color;
      return '<div class="line-item" data-key="' + esc(i.key) + '"><img src="' + imgSrc(p) + '" alt="' + esc(p.name) + '"' + (p.pos ? ' style="object-position:' + p.pos + '"' : '') + '>' +
        '<div><p class="li-name">' + esc(p.name) + '</p><p class="li-meta">' + esc(c) + ' · Size ' + esc(i.size) + '</p>' +
        '<div class="qty"><button data-action="dec" aria-label="Decrease quantity of ' + esc(p.name) + '">−</button><output>' + i.qty + '</output><button data-action="inc" aria-label="Increase quantity of ' + esc(p.name) + '">+</button></div></div>' +
        '<div class="li-side"><span class="li-price">' + inr(p.price * i.qty) + '</span><button class="li-remove" data-action="remove" aria-label="Remove ' + esc(p.name) + ' from bag">Remove</button></div></div>';
    }).join('');
    $('#cartSubtotal').textContent = inr(t.sub);
    $('#shipNote').textContent = t.sub >= 1999 ? 'You’ve unlocked free shipping.' : 'Add ' + inr(1999 - t.sub) + ' more for free shipping. Taxes included.';
  }
  function changeQty(key, delta) {
    var item = cart.filter(function (i) { return i.key === key; })[0];
    if (!item) return;
    item.qty += delta;
    if (item.qty < 1) { removeLine(key); return; }
    if (item.qty > 10) { item.qty = 10; toast('Maximum 10 per item'); }
    save('velora_cart', cart); updateCartUI();
  }
  function removeLine(key) {
    cart = cart.filter(function (i) { return i.key !== key; });
    save('velora_cart', cart); updateCartUI(); toast('Removed from bag');
  }

  /* ---------- Drawers / modals ---------- */
  var openEl = null;
  function openLayer(el) {
    closeLayer(true);
    lastFocus = document.activeElement;
    openEl = el;
    el.classList.add('open'); el.setAttribute('aria-hidden', 'false');
    var ov = $('#overlay'); ov.hidden = false; requestAnimationFrame(function () { ov.classList.add('show'); });
    document.body.classList.add('lock');
    setTimeout(function () { var f = $('[data-close]', el) || el; f.focus(); }, 60);
  }
  function closeLayer(silent) {
    if (!openEl) return;
    var el = openEl; openEl = null;
    el.classList.remove('open'); if (el.id !== 'mainNav') el.setAttribute('aria-hidden', 'true');
    var nav = $('#mainNav');
    if (nav.classList.contains('open')) { nav.classList.remove('open'); document.body.classList.remove('menu-open'); $('#menuToggle').setAttribute('aria-expanded', 'false'); }
    var ov = $('#overlay'); ov.classList.remove('show');
    setTimeout(function () { if (!openEl) ov.hidden = true; }, 350);
    document.body.classList.remove('lock');
    if (!silent && lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openMenu() {
    lastFocus = document.activeElement;
    var nav = $('#mainNav'); nav.classList.add('open'); document.body.classList.add('menu-open');
    $('#menuToggle').setAttribute('aria-expanded', 'true');
    openEl = nav;
    var ov = $('#overlay'); ov.hidden = false; requestAnimationFrame(function () { ov.classList.add('show'); });
    document.body.classList.add('lock');
  }

  /* ---------- Product modal ---------- */
  function openProduct(id) {
    var p = byId(id); if (!p) return;
    modalState = { id: id, color: p.colors[0], size: null, qty: 1 };
    $('#mImg').src = imgSrc(p); $('#mImg').alt = p.name; $('#mImg').style.objectPosition = p.pos || '';
    $('#mCat').textContent = p.cat;
    $('#mTitle').textContent = p.name;
    $('#mPrice').innerHTML = priceHTML(p).replace('<div class="price-row">', '').replace(/<\/div>$/, '');
    $('#mDesc').textContent = p.desc;
    $('#mQty').textContent = 1;
    $('#mMsg').textContent = ''; $('#mMsg').className = 'form-msg';
    renderColors(p); renderSizes(p); syncModalWish();
    openLayer($('#modal'));
  }
  function renderColors(p) {
    $('#mColorName').textContent = COLORS[modalState.color][0];
    $('#mColors').innerHTML = p.colors.map(function (c) {
      return '<button type="button" class="swatch" data-color="' + c + '" style="background:' + COLORS[c][1] + '" aria-label="' + COLORS[c][0] + '" aria-pressed="' + (c === modalState.color) + '"></button>';
    }).join('');
  }
  function renderSizes(p) {
    $('#mSizes').innerHTML = p.sizes.map(function (s) {
      return '<button type="button" class="size" data-size="' + s + '" aria-pressed="' + (s === modalState.size) + '">' + s + '</button>';
    }).join('');
  }
  function syncModalWish() {
    var b = $('#mWish'), on = wish.indexOf(modalState.id) > -1;
    b.setAttribute('aria-pressed', on); b.textContent = on ? '♥ Saved' : '♡ Wishlist';
  }

  /* ---------- Filters / navigation helpers ---------- */
  function setCategory(cat) { filter.cat = cat; filter.q = ''; renderShop(); }

  /* ---------- Events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;

    // generic close buttons
    var closer = t.closest('[data-close]');
    if (closer) {
      var go = closer.getAttribute('data-goto');
      closeLayer();
      if (go) setTimeout(function () { var el = document.getElementById(go); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 200);
      return;
    }
    if (t.id === 'overlay') { closeLayer(); return; }
    if (t.classList && t.classList.contains('modal')) { closeLayer(); return; }

    // category cards
    var cc = t.closest('.cat-card');
    if (cc) { setCategory(cc.getAttribute('data-cat')); return; } // anchor handles scroll

    var go2 = t.closest('[data-cat-go]');
    if (go2) { setCategory(go2.getAttribute('data-cat-go')); goShop(); return; }

    var fs = t.closest('[data-filter-search]');
    if (fs) { filter.cat = 'All'; filter.q = fs.getAttribute('data-filter-search'); renderShop(); goShop(); return; }

    var chip = t.closest('[data-chip]');
    if (chip) { filter.cat = chip.getAttribute('data-chip'); renderShop(); return; }

    var info = t.closest('[data-info]');
    if (info) { e.preventDefault(); var d = INFO[info.getAttribute('data-info')]; $('#infoTitle').textContent = d[0]; $('#infoBody').innerHTML = d[1]; openLayer($('#infoModal')); return; }

    // product card / list actions
    var act = t.closest('[data-action]');
    if (act) {
      var a = act.getAttribute('data-action');
      var holder = act.closest('[data-id]'), key = act.closest('[data-key]');
      var id = holder ? parseInt(holder.getAttribute('data-id'), 10) : null;
      if (a === 'wish') { toggleWish(id); }
      else if (a === 'view') { openProduct(id); }
      else if (a === 'add') {
        var p = byId(id), size = p.sizes[Math.floor(p.sizes.length / 2)];
        addToCart(id, size, p.colors[0], 1);
        toast('Added to bag · ' + p.name + ' (' + COLORS[p.colors[0]][0] + ', ' + size + ')');
      }
      else if (a === 'inc' && key) changeQty(key.getAttribute('data-key'), 1);
      else if (a === 'dec' && key) changeQty(key.getAttribute('data-key'), -1);
      else if (a === 'remove' && key) removeLine(key.getAttribute('data-key'));
      return;
    }

    // modal controls
    var sw = t.closest('.swatch');
    if (sw) { modalState.color = sw.getAttribute('data-color'); renderColors(byId(modalState.id)); return; }
    var sz = t.closest('.size');
    if (sz) { modalState.size = sz.getAttribute('data-size'); renderSizes(byId(modalState.id)); $('#mMsg').textContent = ''; return; }

    if (t.closest('#mMinus')) { modalState.qty = Math.max(1, modalState.qty - 1); $('#mQty').textContent = modalState.qty; return; }
    if (t.closest('#mPlus')) { modalState.qty = Math.min(10, modalState.qty + 1); $('#mQty').textContent = modalState.qty; return; }
    if (t.closest('#mWish')) { toggleWish(modalState.id); return; }
    if (t.closest('#mAdd')) {
      if (!modalState.size) { var m = $('#mMsg'); m.textContent = 'Please select a size.'; m.className = 'form-msg err'; return; }
      var pr = byId(modalState.id);
      addToCart(modalState.id, modalState.size, modalState.color, modalState.qty);
      toast('Added to bag · ' + pr.name);
      closeLayer(true); openLayer($('#cartDrawer'));
      return;
    }

    if (t.closest('#resetFilters')) { filter = { cat: 'All', q: '', sort: 'featured' }; renderShop(); return; }

    if (t.closest('#checkoutBtn')) {
      var tt = cartTotals();
      $('#infoTitle').textContent = 'Order Summary';
      $('#infoBody').innerHTML = '<p>' + tt.count + ' item' + (tt.count > 1 ? 's' : '') + ' · Subtotal <strong>' + inr(tt.sub) + '</strong></p>' +
        '<p>This is a demo storefront, so no payment is taken. Placing a demo order will clear your bag.</p>' +
        '<button class="btn btn-dark btn-block" id="placeOrder">Place Demo Order</button>';
      openLayer($('#infoModal'));
      return;
    }
    if (t.closest('#placeOrder')) { cart = []; save('velora_cart', cart); updateCartUI(); closeLayer(true); toast('Thank you! Your demo order has been placed.'); return; }

    // header
    if (t.closest('#cartToggle')) { openLayer($('#cartDrawer')); return; }
    if (t.closest('#wishlistToggle')) { openLayer($('#wishDrawer')); return; }
    if (t.closest('#menuToggle')) { if ($('#mainNav').classList.contains('open')) closeLayer(); else openMenu(); return; }
    if (t.closest('#mainNav a')) { closeLayer(true); return; }
    if (t.closest('#searchToggle')) {
      var bar = $('#searchBar'); bar.hidden = !bar.hidden;
      if (!bar.hidden) $('#searchInput').focus();
      return;
    }
    if (t.closest('#searchClose')) { $('#searchBar').hidden = true; filter.q = ''; renderShop(); return; }
  });

  $('#searchForm').addEventListener('submit', function (e) {
    e.preventDefault();
    filter.q = $('#searchInput').value; filter.cat = 'All'; renderShop(); goShop();
  });
  $('#searchInput').addEventListener('input', function (e) {
    filter.q = e.target.value; filter.cat = 'All'; renderShop();
  });
  $('#sortSelect').addEventListener('change', function (e) { filter.sort = e.target.value; renderShop(); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (openEl) closeLayer();
      else if (!$('#searchBar').hidden) $('#searchBar').hidden = true;
    }
  });

  /* Newsletter */
  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = $('#newsEmail'), msg = $('#newsMsg'), v = input.value.trim();
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (!v) { msg.textContent = 'Please enter your email address.'; msg.className = 'form-msg err'; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
    if (!ok) { msg.textContent = 'That email doesn’t look right. Please check and try again.'; msg.className = 'form-msg err'; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
    input.removeAttribute('aria-invalid');
    var subs = load('velora_subs', []);
    if (subs.indexOf(v.toLowerCase()) === -1) subs.push(v.toLowerCase());
    save('velora_subs', subs);
    msg.textContent = 'Welcome to VELORA — your 10% welcome offer is on its way.'; msg.className = 'form-msg ok';
    input.value = ''; toast('Thanks for subscribing!');
  });

  /* Header scroll state, active nav link, reveal-on-scroll */
  var header = $('#header');
  window.addEventListener('scroll', function () { header.classList.toggle('scrolled', window.scrollY > 10); }, { passive: true });

  if ('IntersectionObserver' in window) {
    var links = $$('.main-nav a'), map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.classList.remove('active'); });
          map[en.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) navIO.observe(s); });

    var fadeEls = $$('.section-head, .cat-card, .trend-card, .offer, .ts-card, .about-grid > *');
    fadeEls.forEach(function (el) { el.classList.add('fade'); });
    var fadeIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); fadeIO.unobserve(en.target); } });
    }, { threshold: 0.12 });
    fadeEls.forEach(function (el) { fadeIO.observe(el); });
  }

  /* ---------- Init ---------- */
  $('#year').textContent = new Date().getFullYear();
  renderNew(); renderShop(); updateWishUI(); updateCartUI();
})();
