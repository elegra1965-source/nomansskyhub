/* No Man's Sky Hub — "🔥 Trending this week" (2026-10-19, Tony).
   The Galactic Map's most-viewed charted systems this week: medals for the top 3,
   rank arrows, "last week's #1", and a link to the full list on the map. Also puts
   the medal on a top-3 system's card in "Charted by travellers". Same look as the
   alliance top 5. Reads the map's small trending feed; hidden if it fails or is empty
   (no "0 views" anywhere). The ticker tape (ticker.js) reads the same feed. */
(function () {
  var MAP = 'https://map.nomansskyhub.app';
  var FEED = MAP + '/.netlify/functions/trending';
  var MEDAL = ['🥇', '🥈', '🥉'];
  // 2026-11-08 (Tony): the drawn medal instead of the emoji (emoji only if the medal script has not loaded)
  function medalIcon(r) { return window.NMSMedals ? NMSMedals.mini(r) : document.createTextNode(MEDAL[r - 1] + ' '); }
  var GAL = ['Euclid','Hilbert Dimension','Calypso','Hesperius Dimension','Hyades','Ickjamatew','Budullangr','Kikolgallr','Eltiensleen','Eissentam','Elkupalos','Aptarkaba','Ontiniangp','Odiwagiri','Ogtialabi','Muhacksonto','Hitonskyer','Rerasmutul','Isdoraijung','Doctinawyra','Loychazinq','Zukasizawa','Ekwathore','Yeberhahne','Twerbetek','Sivarates','Eajerandal','Aldukesci','Wotyarogii','Sudzerbal','Maupenzhay','Sugueziume','Brogoweldian','Ehbogdenbu','Ijsenufryos','Nipikulha','Autsurabin','Lusontrygiamh','Rewmanawa','Ethiophodhe','Urastrykle','Xobeurindj','Oniijialdu','Wucetosucc','Ebyeloof','Odyavanta','Milekistri','Waferganh','Agnusopwit','Teyaypilny','Zalienkosm','Ladgudiraf','Mushonponte','Amsentisz','Fladiselm','Laanawemb','Ilkerloor','Davanossi','Ploehrliou','Corpinyaya','Leckandmeram','Quulngais','Nokokipsechl','Rinblodesa','Loydporpen','Ibtrevskip','Elkowaldb','Heholhofsko','Yebrilowisod','Husalvangewi',"Ovna'uesed",'Bahibusey','Nuybeliaure','Doshawchuc','Ruckinarkh','Thorettac','Nuponoparau','Moglaschil','Uiweupose','Nasmilete','Ekdaluskin','Hakapanasy','Dimonimba','Cajaccari','Olonerovo','Umlanswick','Henayliszm','Utzenmate','Umirpaiya','Paholiang','Iaereznika','Yudukagath','Boealalosnj','Yaevarcko','Coellosipp','Wayndohalou','Smoduraykl','Apmaneessu','Hicanpaav','Akvasanta','Tuychelisaor','Rivskimbe','Daksanquix','Kissonlin','Aediabiel','Ulosaginyik','Roclaytonycar','Kichiaroa','Irceauffey','Nudquathsenfe','Getaizakaal','Hansolmien','Bloytisagra','Ladsenlay','Luyugoslasr','Ubredhatk','Cidoniana','Jasinessa','Torweierf','Saffneckm','Thnistner','Dotusingg','Luleukous','Jelmandan','Otimanaso','Enjaxusanto','Sezviktorew','Zikehpm','Bephembah','Broomerrai','Meximicka','Venessika','Gaiteseling','Zosakasiro','Drajayanes','Ooibekuar','Urckiansi','Dozivadido','Emiekereks','Meykinunukur','Kimycuristh','Roansfien','Isgarmeso','Daitibeli','Gucuttarik','Enlaythie','Drewweste','Akbulkabi','Homskiw','Zavainlani','Jewijkmas','Itlhotagra','Podalicess','Hiviusauer','Halsebenk','Puikitoac','Gaybakuaria','Grbodubhe','Rycempler','Indjalala','Fontenikk','Pasycihelwhee','Ikbaksmit','Telicianses','Oyleyzhan','Uagerosat','Impoxectin','Twoodmand','Hilfsesorbs','Ezdaranit','Wiensanshe','Ewheelonc','Litzmantufa','Emarmatosi','Mufimbomacvi','Wongquarum','Hapirajua','Igbinduina','Wepaitvas','Sthatigudi','Yekathsebehn','Ebedeagurst','Nolisonia','Ulexovitab','Iodhinxois','Irroswitzs','Bifredait','Beiraghedwe','Yeonatlak','Cugnatachh','Nozoryenki','Ebralduri','Evcickcandj','Ziybosswin','Heperclait','Sugiuniam','Aaseertush','Uglyestemaa','Horeroedsh','Drundemiso','Ityanianat','Purneyrine','Dokiessmat','Nupiacheh','Dihewsonj','Rudrailhik','Tweretnort','Snatreetze','Iwundaracos','Digarlewena','Erquagsta','Logovoloin','Boyaghosganh','Kuolungau','Pehneldept','Yevettiiqidcon','Sahliacabru','Noggalterpor','Chmageaki','Veticueca','Vittesbursul','Nootanore','Innebdjerah','Kisvarcini','Cuzcogipper','Pamanhermonsu','Brotoghek','Mibittara','Huruahili','Raldwicarn','Ezdartlic','Badesclema','Isenkeyan','Iadoitesu','Yagrovoisi','Ewcomechio','Inunnunnoda','Dischiutun','Yuwarugha','Ialmendra','Reponudrle','Rinjanagrbo','Zeziceloh','Oeileutasc','Zicniijinis','Dugnowarilda','Neuxoisan','Ilmenhorn','Rukwatsuku','Nepitzaspru','Chcehoemig','Haffneyrin','Uliciawai','Tuhgrespod','Iousongola','Odyalutai'];
  function flameIcon() { var i = el('i', 'nmsfl'); i.setAttribute('aria-hidden', 'true'); return i; }
  function gal(g) { return GAL[g] || ('Galaxy ' + (g + 1)); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function plain(s) { var t = document.createElement('textarea'); t.innerHTML = String(s || ''); return t.value; }
  function link(x) { return MAP + '/?arrival=1&addr=' + x.address + '&galaxy=' + x.galaxy; }
  var rank = {}, mode = 'week', week = '';
  function T2(s, v) { return window.NMS_T ? NMS_T(s, v) : s.replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : m; }); }
  function medalCard(x, last, reveal) {
    var wl = ''; try { var d = new Date(week + 'T12:00:00Z'); if (!isNaN(d)) wl = window.NMS_DATE ? NMS_DATE(d, { day: 'numeric', month: 'short', timeZone: 'UTC' }) : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', timeZone: 'UTC' }); } catch (e) {}
    var name = plain(x.name) || T2('Unnamed system');
    return NMSMedals.card({
      metal: NMSMedals.rankMetal(x.rank), label: '#' + x.rank, reveal: !!reveal,
      kick: '◈ ' + (last ? T2('Trending · last week') : (wl ? T2('Trending · week of {date}', { date: wl }) : T2('Trending this week'))),
      title: T2('Most viewed #{n}', { n: x.rank }),
      big: T2(x.views === 1 ? '{n} VIEW' : '{n} VIEWS', { n: x.views }),
      sub: T2(last ? 'Last week · {galaxy}' : 'This week · {galaxy}', { galaxy: gal(x.galaxy) }),
      lab: T2('System'), sys: name, hex: x.address,
      meta: gal(x.galaxy) + (x.editor ? ' · ' + T2('Charted by {name}', { name: plain(x.editor) }) : ''),
      next: T2('A new list starts every Monday (UK)'),
      file: 'nms-trending-' + x.rank + '-' + x.address,
      shareText: MEDAL[x.rank - 1] + ' ' + name + ' is #' + x.rank + ' most viewed on the NMS Galactic Map ' + (last ? 'last week' : 'this week') + '! Portal: ' + x.address,
      shareUrl: link(x),
      wide: { label: '▤ ' + T2('View Trending list'), run: function () { window.open(MAP + '/?trending=1', '_blank', 'noopener'); } }
    });
  }

  // your own top-3 system: the card pops once per system per week, with the colour reveal.
  // Match = the system's 'charted by' name equals the name on this device (Traveller ID / map name).
  function myTrending(j) {
    if (!window.NMSMedals) return;
    var me = NMSMedals.me().toLowerCase(); if (!me) return;
    var top = j.show || j.top || [], last = (j.mode === 'last'), k = 'nmsHubTrendSeen', seen = {};
    try { seen = JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) {}
    var pick = null;
    top.forEach(function (x) {
      var id = (last ? 'last:' : '') + (j.week || '') + ':' + x.key + ':' + x.rank;
      if (!pick && x.rank <= 3 && String(plain(x.editor)).trim().toLowerCase() === me && !seen[id]) pick = { x: x, id: id };
    });
    if (!pick) return;
    var tries = 0;
    (function go() {
      var intro = document.getElementById('intro'), tour = document.getElementById('nmsTourCard');
      var busy = (intro && getComputedStyle(intro).display !== 'none') || document.querySelector('.nmsm-ov') || (tour && tour.offsetParent);
      if (busy && tries++ < 40) { setTimeout(go, 3000); return; }
      if (busy) return;
      seen[pick.id] = 1;
      Object.keys(seen).forEach(function (q) { if (q.indexOf(j.week || '') < 0) delete seen[q]; });
      try { localStorage.setItem(k, JSON.stringify(seen)); } catch (e) {}
      medalCard(pick.x, last, true);
    })();
  }
  function copyLink(e) {
    e.preventDefault(); e.stopPropagation();
    var b = this, url = b.getAttribute('data-link'), t = b.getAttribute('data-label') || b.textContent;
    b.setAttribute('data-label', t);
    function ok() { b.textContent = '✓ Link copied. Paste it anywhere'; setTimeout(function () { b.textContent = t; }, 2500); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, function () { window.prompt('Copy this link:', url); });
    else window.prompt('Copy this link:', url);
  }

  function move(m) {
    if (m === 'new') return el('span', 'tr-mv new', 'NEW');
    if (m > 0) return el('span', 'tr-mv up', '▲' + m);
    if (m < 0) return el('span', 'tr-mv dn', '▼' + (-m));
    return el('span', 'tr-mv', '–');
  }

  function build(j) {
    var top = j.show || j.top || [], last = mode === 'last';
    if (!top.length && !j.lastWeek) return null;
    var s = el('section', 'al-sec tr-sec'); s.id = 'trending';
    var head = el('div', 'al-head');
    head.appendChild(el('div', 'al-kicker', '◆ Galactic Map · Leaderboard'));
    var h2 = el('h2', 'al-title'); h2.appendChild(flameIcon()); h2.appendChild(document.createTextNode(last ? 'Last week’s final standings' : 'Trending this week')); head.appendChild(h2);
    head.appendChild(el('p', 'al-sub', last
      ? 'A new week has started on the Galactic Map. These were last week’s most-viewed systems until this week’s list fills up.'
      : 'The charted systems travellers opened most on the Galactic Map this week. Resets every Monday at midnight (UK). Chart yours and it could be next.'));
    s.appendChild(head);

    var live = el('div', 'al-live tr-live');
    var lh = el('div', 'al-live-h tr-h'); lh.appendChild(el('span', 'al-dot')); var lt = el('span', 'dc-htxt'), ht = el('span'); ht.appendChild(flameIcon()); ht.appendChild(document.createTextNode('TRENDING')); lt.appendChild(ht);
    lt.appendChild(el('small', 'dc-hsub', last ? 'Last week’s final top ' + top.length : 'Most viewed this week'));
    lh.appendChild(lt);
    var lb = el('a', 'tr-link', 'Leaderboard ›'); lb.href = MAP + '/?trending=1'; lb.target = '_blank'; lb.rel = 'noopener';
    lb.setAttribute('aria-label', 'Open the full trending leaderboard on the Galactic Map');
    lh.appendChild(lb); live.appendChild(lh);
    if (!top.length) live.appendChild(el('div', 'tr-empty', 'A new week has started. Open some charted systems on the map!'));
    // 2026-10-20 (Tony): gold, silver and bronze stay open; 4th place down folds away to save scrolling
    var more = null, moreBtn = null, moreBtn2 = null;
    if (top.length > 3) {
      more = el('div', 'tr-more'); more.id = 'trMore';
      moreBtn = el('button', 'tr-more-btn'); moreBtn.type = 'button';
      moreBtn.setAttribute('aria-controls', 'trMore');
      // 2026-11-06 (Tony): second fold button under place 10, so you don't scroll back up to fold the list
      moreBtn2 = el('button', 'tr-more-btn'); moreBtn2.type = 'button'; moreBtn2.setAttribute('aria-controls', 'trMore');
      var open = false; try { open = localStorage.getItem('nmsHubTrMore') === '1'; } catch (e) {}
      var setOpen = function (o) {
        more.hidden = !o; moreBtn2.hidden = !o;
        [moreBtn, moreBtn2].forEach(function (b) {
          b.setAttribute('aria-expanded', o ? 'true' : 'false');
          b.textContent = o ? 'Show top 3 only ▴' : 'Show places 4–' + top[top.length - 1].rank + ' ▾';
        });
        try { localStorage.setItem('nmsHubTrMore', o ? '1' : '0'); } catch (e) {}
      };
      moreBtn.addEventListener('click', function () { setOpen(more.hidden); });
      moreBtn2.addEventListener('click', function () { setOpen(false); moreBtn.scrollIntoView({ block: 'center' }); });
      setOpen(open);
    }
    top.forEach(function (x) {
      var box = (more && x.rank > 3) ? more : live;
      var r = el('a', 'al-row al-lrow tr-row' + (x.rank <= 3 ? ' tr-medal' : ''));
      r.href = link(x); r.target = '_blank'; r.rel = 'noopener';
      if (x.rank <= 3 && window.NMSMedals) {
        // 2026-10-30: real medal; tap it for the medal card (Download / Share)
        var pm = el('span', 'pos tr-mdl'); pm.appendChild(NMSMedals.mini(x.rank));
        pm.setAttribute('role', 'button'); pm.tabIndex = 0; pm.setAttribute('aria-label', T2('Medal #{n}', { n: x.rank }));
        (function (x) {
          function go(e) { e.preventDefault(); e.stopPropagation(); medalCard(x, last); }
          pm.addEventListener('click', go);
          pm.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') go(e); });
        })(x);
        r.appendChild(pm);
      } else r.appendChild(el('span', 'pos', x.rank <= 3 ? MEDAL[x.rank - 1] : String(x.rank)));
      var nm = el('span', 'al-lname');
      nm.appendChild(el('b', null, plain(x.name) || 'Unnamed system'));
      nm.appendChild(el('span', 'tr-by', (x.editor ? ' by ' + plain(x.editor) : '') + ' · ' + gal(x.galaxy)));
      var g = el('span', 'tr-glyphs'); g.setAttribute('aria-label', 'Portal address ' + x.address);
      x.address.split('').forEach(function (ch) { var im = el('img'); im.src = MAP + '/glyphs/glyph-mask-' + ch + '.png'; im.alt = ch; g.appendChild(im); });
      g.appendChild(el('span', null, x.address));
      nm.appendChild(g);
      r.appendChild(nm);
      var st = el('span', 'al-lstat');
      st.appendChild(document.createTextNode(x.views + (x.views === 1 ? ' view' : ' views')));
      if (!last) { st.appendChild(el('br')); st.appendChild(move(x.move)); }
      r.appendChild(st);
      box.appendChild(r);
      // 2026-10-19 (Tony): one-tap link to this system's picture (medal for the top 3),
      // for pasting where pictures can't be attached -- Reddit messages etc.
      var cp = el('button', 'tr-copy', x.rank <= 3 ? 'Copy medal picture link' : 'Copy picture link');
      cp.type = 'button';
      cp.setAttribute('data-link', MAP + '/?rankcard=' + x.address + '&galaxy=' + gal(x.galaxy).replace(/[^A-Za-z0-9]/g, ''));
      cp.addEventListener('click', copyLink);
      box.appendChild(cp);
    });
    if (more) { live.appendChild(moreBtn); live.appendChild(more); live.appendChild(moreBtn2); }
    if (j.lastWeek && !last) {
      var lw = el('div', 'tr-last');
      lw.appendChild(medalIcon(1)); lw.appendChild(document.createTextNode(' Last week’s #1: '));
      var a = el('a', null, plain(j.lastWeek.name) || 'Unnamed system'); a.href = link(j.lastWeek); a.target = '_blank'; a.rel = 'noopener';
      lw.appendChild(a);
      lw.appendChild(document.createTextNode(' · ' + gal(j.lastWeek.galaxy)));
      live.appendChild(lw);
    }
    s.appendChild(live);
    s.trLive = live;
    return s;
  }

  // medal on a top-3 system's card in "Charted by travellers" (discoveries.js)
  function decorate() {
    var cards = document.querySelectorAll('#discoveries .dc-card');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i], nm = c.querySelector('.dc-name');
      if (!nm || nm.querySelector('.tr-badge')) continue;
      var m = /addr=([0-9A-F]{12})&galaxy=(\d+)/.exec(c.getAttribute('href') || ''); if (!m) continue;
      var r = rank[m[2] + ':' + m[1]]; if (!r || r > 3) continue;
      var bd = el('span', 'tr-badge'); bd.appendChild(medalIcon(r)); bd.appendChild(document.createTextNode(' #' + r + (mode === 'last' ? ' last week' : ' Most viewed'))); nm.appendChild(bd);
    }
  }

  // jump bar TRENDING + the Galactic Map link: land on the Trending box (tabs on phones), not the top of the page
  function wire(target, before) {
    function go() { if (before) before(); try { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
    var jb = document.querySelector('.jumpbar a[href="#trending"]');
    if (jb) jb.addEventListener('click', function (e) { e.preventDefault(); go(); });
    if (/^#(trending|discoveries)$/.test(window.NMS_HASH || '')) { setTimeout(go, 500); setTimeout(go, 1800); }
  }

  function place(s) {
    var d = document.getElementById('discoveries'), al = document.getElementById('alliances');
    // Preferred (2026-10-19, Tony): side by side with Top surveyors inside "Charted by
    // travellers", photo tiles underneath -- less scrolling than a separate section.
    var sv = d && (d.querySelector('.dc-col') || d.querySelector('.dc-live'));
    if (sv && s.trLive) {
      var pair = el('div', 'tr-pair');
      sv.parentNode.insertBefore(pair, sv);
      // phones: one box with two tabs (Trending | Top surveyors); desktop keeps them side by side
      var tabs = el('div', 'tr-tabs'); tabs.setAttribute('role', 'tablist');
      var bt = el('button', 'on', 'TRENDING'), bs = el('button', null, 'TOP SURVEYORS');
      [bt, bs].forEach(function (b) { b.type = 'button'; b.setAttribute('role', 'tab'); });
      function pick(w) { pair.setAttribute('data-tab', w); bt.className = w === 'tr' ? 'on' : ''; bs.className = w === 'sv' ? 'on' : ''; bt.setAttribute('aria-selected', w === 'tr'); bs.setAttribute('aria-selected', w === 'sv'); }
      bt.addEventListener('click', function () { pick('tr'); }); bs.addEventListener('click', function () { pick('sv'); });
      pair.appendChild(tabs); tabs.appendChild(bt); tabs.appendChild(bs);
      pair.appendChild(sv); pair.appendChild(s.trLive);
      s.trLive.id = 'trending';
      pick('tr');
      window.addEventListener('hashchange', function () { if (location.hash === '#trending') pick('tr'); });
      wire(pair, function () { pick('tr'); });
      return;
    }
    var after = d || al;
    if (after && after.parentNode) after.parentNode.insertBefore(s, after.nextSibling);
    else { var f = document.querySelector('footer'); if (f) f.parentNode.insertBefore(s, f); }
    wire(s);
  }

  function run() {
    fetch(FEED).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      mode = j.mode || 'week'; week = j.week || '';
      (j.show || j.top || []).forEach(function (x) { rank[x.key] = x.rank; });
      var s = build(j);
      setTimeout(function () { myTrending(j); }, 1500);
      // wait briefly for Charted by travellers so Trending can sit beside Top surveyors
      var tries = 0;
      (function wait() {
        if (!document.getElementById('discoveries') && tries++ < 10) { setTimeout(wait, 400); return; }
        if (s && !document.getElementById('trending')) place(s);
        decorate();
      })();
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
