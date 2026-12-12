(function () {
  'use strict';

  var NONVEG = /chicken|egg|fish|prawn|mutton|crab|kabab|kebab|keema|pomfret|dragon|podimass|devil|non[ -]?veg|poda\b|tangri|tangdi|kalmi|biryani.*(egg|mutton)/i;

  // ---- Parse the compact menu source into a flat list of products ----
  var products = [];
  window.MENU_GROUPS.forEach(function (g, gi) {
    g.items.trim().split('\n').forEach(function (line, li) {
      var parts = line.split('|');
      var name = parts[0].trim();
      var firstPrice = parts[1].trim();
      var flag = firstPrice.charAt(0);
      var veg;
      if (g.veg !== undefined) veg = g.veg;
      else if (flag === '!') veg = false;
      else if (flag === '^') veg = true;
      else if (flag === '?') veg = null;
      else veg = !NONVEG.test(name);
      var prices = parts.slice(1).map(function (p) { return parseInt(p.replace(/[^0-9]/g, ''), 10); });
      products.push({
        id: gi + '-' + li,
        name: name,
        cat: g.cat,
        sub: g.sub,
        unit: g.unit || '',
        cols: g.cols || null,
        prices: prices,
        veg: veg,
        group: gi,
        hay: (name + ' ' + g.sub).toLowerCase()
      });
    });
  });

  var cats = window.CATEGORIES;
  var catById = {};
  cats.forEach(function (c) { c.count = 0; catById[c.id] = c; });
  products.forEach(function (p) { catById[p.cat].count++; });

  var state = { q: '', cat: 'all', diet: 'all' };

  var $ = function (s) { return document.querySelector(s); };
  var chipsEl = $('#chips'), resultsEl = $('#results'), countEl = $('#count'),
      emptyEl = $('#empty'), searchEl = $('#search');

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  // ---- Category chips ----
  function renderChips() {
    var html = '<button type="button" class="chip" data-cat="all" aria-pressed="true">All <small>' + products.length + '</small></button>';
    cats.forEach(function (c) {
      html += '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="false">' +
        '<span aria-hidden="true">' + c.icon + '</span> ' + esc(c.name) + ' <small>' + c.count + '</small></button>';
    });
    chipsEl.innerHTML = html;
  }

  function syncChips() {
    chipsEl.querySelectorAll('.chip').forEach(function (b) {
      var on = b.getAttribute('data-cat') === state.cat;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
    });
    document.querySelectorAll('.diet-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-diet') === state.diet);
    });
  }

  function matches(p) {
    if (state.cat !== 'all' && p.cat !== state.cat) return false;
    if (state.diet === 'veg' && p.veg !== true) return false;
    if (state.diet === 'nonveg' && p.veg !== false) return false;
    if (state.q) {
      var catName = catById[p.cat].name.toLowerCase();
      for (var i = 0; i < state.tokens.length; i++) {
        var t = state.tokens[i];
        if (p.hay.indexOf(t) === -1 && catName.indexOf(t) === -1) return false;
      }
    }
    return true;
  }

  function priceHtml(p) {
    if (p.cols) {
      return '<div class="price multi">' + p.prices.map(function (v, i) {
        return '<span><small>' + p.cols[i] + '</small>₹' + v + '</span>';
      }).join('') + '</div>';
    }
    return '<div class="price">₹' + p.prices[0] + '</div>';
  }

  function cardHtml(p) {
    var mark = p.veg === null ? '' : '<i class="dot ' + (p.veg ? 'veg' : 'nonveg') + '" title="' + (p.veg ? 'Vegetarian' : 'Non-vegetarian') + '"></i>';
    return '<article class="card">' +
      '<div class="card-main">' + mark +
      '<div><h4>' + esc(p.name) + '</h4>' + (p.unit ? '<p class="unit">' + esc(p.unit) + '</p>' : '') + '</div></div>' +
      priceHtml(p) + '</article>';
  }

  function render() {
    state.tokens = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    var list = products.filter(matches);
    var out = '';

    cats.forEach(function (c) {
      var inCat = list.filter(function (p) { return p.cat === c.id; });
      if (!inCat.length) return;
      var thumb = c.img
        ? '<img src="' + c.img + '" alt="" loading="lazy" width="64" height="64">'
        : '<span class="thumb-icon" aria-hidden="true">' + c.icon + '</span>';
      out += '<section class="category" id="cat-' + c.id + '"><div class="cat-head">' + thumb +
        '<h3>' + esc(c.name) + '</h3><span class="cat-count">' + inCat.length + ' item' + (inCat.length > 1 ? 's' : '') + '</span></div>';
      var lastGroup = -1;
      var subs = {};
      inCat.forEach(function (p) { subs[p.group] = (subs[p.group] || 0) + 1; });
      var distinctSubs = Object.keys(subs).length;
      inCat.forEach(function (p, i) {
        if (p.group !== lastGroup) {
          if (lastGroup !== -1) out += '</div>';
          var showSub = distinctSubs > 1 || p.sub.toLowerCase() !== c.name.toLowerCase();
          if (showSub) out += '<h5 class="sub">' + esc(p.sub) + '</h5>';
          out += '<div class="grid">';
          lastGroup = p.group;
        }
        out += cardHtml(p);
      });
      out += '</div></section>';
    });

    resultsEl.innerHTML = out;
    emptyEl.hidden = list.length > 0;
    countEl.textContent = list.length === products.length
      ? 'Showing all ' + products.length + ' dishes'
      : 'Showing ' + list.length + ' of ' + products.length + ' dishes';
    syncChips();
  }

  // ---- Events ----
  chipsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    state.cat = b.getAttribute('data-cat');
    render();
    var top = $('#toolbar').getBoundingClientRect().top + window.scrollY - 70;
    if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'smooth' });
    b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  });

  document.querySelector('.diet').addEventListener('click', function (e) {
    var b = e.target.closest('.diet-btn');
    if (!b) return;
    state.diet = b.getAttribute('data-diet');
    render();
  });

  searchEl.addEventListener('input', function () {
    state.q = searchEl.value.trim();
    render();
  });

  $('#reset').addEventListener('click', function () {
    state = { q: '', cat: 'all', diet: 'all' };
    searchEl.value = '';
    render();
  });

  $('#year').textContent = new Date().getFullYear();
  renderChips();
  render();
})();
