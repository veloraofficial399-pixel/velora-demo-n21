/* Gulbahar: puts the client's details on the page, plays the envelope and joining-hands opening,
   lets the clip's last frame become the first screen, and drops each celebration's board open on scroll. */
(function () {
  var D = window.__GB, T = D.t || {};
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function lines(e, v) { e.textContent = v || ''; if (String(v || '').indexOf('\n') >= 0) e.style.whiteSpace = 'pre-line'; }
  function has(v) { return String(v || '').trim() !== ''; }
  function hide(e) { if (e) e.style.display = 'none'; }
  function maps(q) { q = String(q || '').trim(); return /^https?:\/\//.test(q) ? q : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); }

  /* whose name comes first: the groom's side prints the groom first, the bride's side the bride */
  var gFirst = D.order !== 'bride';
  var A = gFirst ? D.groom : D.bride, B = gFirst ? D.bride : D.groom;
  var F = { parA: gFirst ? T.pG : T.pB, parB: gFirst ? T.pB : T.pG, child: gFirst ? T.son : T.daughter, ofB: gFirst ? T.daughterOf : T.sonOf };

  $$('[data-t]').forEach(function (e) { var v = T[e.getAttribute('data-t')]; if (typeof v === 'string') lines(e, v); });
  $$('[data-ph]').forEach(function (e) { e.placeholder = T[e.getAttribute('data-ph')] || ''; });
  $$('[data-n]').forEach(function (e) { e.textContent = (e.getAttribute('data-n') === '1' ? A : B) || ''; });
  $$('[data-f]').forEach(function (e) { lines(e, F[e.getAttribute('data-f')]); });
  var rq0 = $('#request'); rq0.textContent = [T.request, F.child].filter(has).join(' '); if (String(T.request || '').indexOf('\n') >= 0) rq0.style.whiteSpace = 'pre-line';
  [['blessEyebrow', '#sInvite .eyebrow'], ['place', '.hero .place'], ['kind', '.hero .kind'], ['cdLine', '#sCount > .body'], ['stText2', '#sStory [data-t=stText2]'],
   ['rsvpLine', '#sRsvp .card > .body'], ['endAr', '#sEnd .ar'], ['endTr', '#sEnd .tr'], ['endFam', '[data-t=endFam]'], ['jzk', '#sEnd .jzk'], ['verseRef', '#sVerse .ref'], ['verseTr', '#sVerse .tr'], ['verseAr', '#sVerse .ar']].forEach(function (k) { if (!has(T[k[0]])) hide($(k[1])); });
  if (!has(T.verseAr) && !has(T.verseTr)) hide($('#sVerse'));

  var when = new Date(D.iso || '2027-02-12T16:30:00+05:30'); if (isNaN(when)) when = new Date('2027-02-12T16:30:00+05:30');
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var pad = function (n) { return ('0' + n).slice(-2); };
  $('#heroDate').textContent = has(T.heroDate) ? T.heroDate : DAY[when.getDay()] + ' · ' + when.getDate() + ' ' + MON[when.getMonth()] + ' ' + when.getFullYear();
  document.title = (A || '') + ' & ' + (B || '') + ' · Nikah';

  /* our story: the painted couple, or the couple's own photo */
  if (D.storyPhoto) $('#storyImg').src = D.storyPhoto;

  /* the celebrations: one board each, with its own golden picture */
  var PIC = { mehndi: 'peony-blush.webp', nikah: 'icon-scroll.webp', walima: 'icon-dome.webp', lantern: 'lantern.webp', flower: 'gold-flower.webp' };
  function pick(x, i) {
    if (x.pic && PIC[x.pic]) return x.pic; var n = String(x.name || '').toLowerCase();
    if (/meh?e?n?di|mehandi|henna|haldi|manjha|maiyun|ubtan|sanchaq|dholki/.test(n)) return 'mehndi';
    if (/nikah|nikkah|nikaah|aqd|wedding|shaadi|shadi/.test(n)) return 'nikah';
    if (/walima|valima|dawat|dinner|feast/.test(n)) return 'walima';
    return i % 2 ? 'flower' : 'lantern';
  }
  var evs = [];
  (D.events || []).filter(function (x) { return x && has(x.name); }).forEach(function (x, i) {
    var a = el('article', 'ev'), bar = el('span', 'bar'), lamp = el('div', 'lamp ' + (i % 2 ? 'l' : 'r')), li = el('img'), bd = el('div', 'board'), ic = el('img', 'ico'), k = pick(x, i);
    li.src = 'assets/lantern.webp'; li.alt = ''; lamp.appendChild(li);
    ic.src = 'assets/' + PIC[k]; ic.alt = ''; if (k === 'mehndi') ic.style.width = 'calc(22*var(--u))'; bd.appendChild(ic);
    bd.appendChild(el('h3', '', x.name));
    if (has(x.when)) bd.appendChild(el('p', 'ln when', x.when));
    if (has(x.time)) bd.appendChild(el('p', 'ln time', x.time));
    if (has(x.where)) bd.appendChild(el('p', 'ln where', x.where));
    if (has(x.note)) { var nt = el('p', 'ln note'); lines(nt, x.note); bd.appendChild(nt); }
    if (has(x.map) || has(x.where)) { var m = el('a', 'ln map', T.mapLink || 'View map'); m.target = '_blank'; m.rel = 'noopener'; m.href = maps(x.map || [x.where, String(T.vAddr || '').split('\n').pop()].filter(has).join(', ')); bd.appendChild(m); }
    a.appendChild(bar); a.appendChild(lamp); a.appendChild(bd); $('#evlist').appendChild(a); evs.push(a);
  });
  if (!evs.length) hide($('#sEvents'));

  /* the venue: a golden arch at dusk, or the client's own venue photo */
  if (D.vPhoto) { var vw = $('#vwin'), vp = el('img', 'vp'); vp.src = D.vPhoto; vp.alt = ''; vw.appendChild(vp); vw.classList.add('photo'); }
  $('#vMap').href = maps(D.vMap || [T.vName, T.vAddr].filter(has).join(', '));
  if (!has(T.vName) && !has(T.vAddr)) hide($('#sVenue'));

  /* our moments: only when the client adds photos */
  var g = (D.gallery || []).filter(Boolean).slice(0, 12);
  g.forEach(function (src) { var f = el('div', 'ph rv'), im = el('img'); im.src = src; im.alt = ''; im.loading = 'lazy'; f.appendChild(im); $('#gal').appendChild(f); });
  if (!g.length) hide($('#sGallery'));

  /* ---------- the song ---------- */
  var gate = $('#gate'), vid = $('#vid'), poster = $('#poster'), song = $('#song'), music = $('#music'), fx = $('#fx');
  if (D.song) { song.preload = 'auto'; song.src = D.song; song.load(); music.hidden = false; }
  function play() { if (D.song && song.paused) { var p = song.play(); if (p && p.then) p.then(function () { music.classList.add('on'); }).catch(function () {}); } }
  music.addEventListener('click', function () { if (song.paused) play(); else { song.pause(); music.classList.remove('on'); } });

  /* ---------- the opening: tap, the song starts, the envelope opens and the hands meet; the last frame is already the first screen ---------- */
  var started = false, finished = false, drift = 0;
  function opened() {
    document.body.classList.remove('locked'); document.body.classList.add('open');
    shower(22, 10); if (!drift) drift = setInterval(function () { if (!document.hidden) shower(1, 3); }, 7000);
    reveal();
  }
  function finish() {
    if (finished) return; finished = true;
    window.scrollTo(0, 0); gate.classList.add('done'); setTimeout(function () { gate.style.display = 'none'; }, 1100); opened();
  }
  function start() {
    if (started) return; started = true;
    gate.classList.add('playing'); play();
    if ('requestVideoFrameCallback' in vid) vid.requestVideoFrameCallback(function () { poster.style.display = 'none'; });
    else vid.addEventListener('playing', function () { setTimeout(function () { poster.style.display = 'none'; }, 80); });
    vid.addEventListener('ended', finish);
    var p = vid.play(); if (p && p.catch) p.catch(finish);
    setTimeout(function () { if (vid.currentTime < .05) finish(); }, 4000);
    setTimeout(finish, 14000);
  }
  gate.addEventListener('pointerdown', play);
  gate.addEventListener('click', start);
  gate.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start(); } });

  /* ---------- petals and gold sparkles ---------- */
  function petal(x, delay) {
    var e = document.createElement('i');
    e.style.cssText = 'left:' + x + '%;--w:' + (12 + Math.random() * 10) + 'px;--d:' + (7 + Math.random() * 5) + 's;--x1:' + Math.round(Math.random() * 60 - 30) + 'px;--x2:' + Math.round(Math.random() * 70 - 35) + 'px;animation-delay:' + delay + 's';
    fx.appendChild(e); setTimeout(function () { e.remove(); }, (13 + delay) * 1000);
  }
  function spark(delay) {
    var e = document.createElement('b');
    e.style.cssText = 'left:' + Math.random() * 96 + '%;top:' + (8 + Math.random() * 70) + '%;--d:' + (1.6 + Math.random() * 1.4) + 's;animation-delay:' + delay + 's';
    fx.appendChild(e); setTimeout(function () { e.remove(); }, (4 + delay) * 1000);
  }
  function shower(p, s) { var i; for (i = 0; i < p; i++) petal(Math.random() * 98, p > 1 ? Math.random() * 2.4 : 0); for (i = 0; i < s; i++) spark(Math.random() * 2); }

  /* ---------- each part comes in as it scrolls up; a celebration's board drops open once its top passes 72% of the screen ---------- */
  var pending = $$('.rv,.ev'), rq = 0;
  function reveal() {
    rq = 0; var h = innerHeight;
    pending = pending.filter(function (e) { if (e.offsetParent === null) return true; var t = e.getBoundingClientRect().top, line = e.classList.contains('ev') ? h * .72 : h * .9; if (t < line) { e.classList.add('in'); return false; } return true; });
  }
  addEventListener('scroll', function () { if (!rq) rq = requestAnimationFrame(reveal); }, { passive: true });

  /* ---------- countdown ---------- */
  var cells = $$('.tiles b');
  function count() {
    var s = Math.max(0, Math.floor((when - Date.now()) / 1000));
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach(function (v, i) { cells[i].textContent = i || v < 100 ? pad(v) : String(v); });
  }
  count(); setInterval(count, 1000);

  /* ---------- the reply card ---------- */
  $('#rsvp').addEventListener('submit', function (e) {
    e.preventDefault(); var n = $('#rName');
    if (!n.value.trim()) { n.focus(); n.placeholder = 'Please write your name'; return; }
    var f = new FormData(this);
    var msg = "RSVP — Rehan & Afiya's wedding (Friday, 22 January 2027)\nName: " + n.value.trim() + "\nAttending: " + (f.get('attend') === 'Yes' ? 'Yes' : 'No') + "\nGuests: " + (f.get('attend') === 'Yes' ? f.get('guests') : '0') + (String(f.get('message') || '').trim() ? "\nNote: " + String(f.get('message')).trim() : '');
    window.open('https://wa.me/917025423395?text=' + encodeURIComponent(msg), '_blank');
    this.style.display = 'none'; $('#thanks').style.display = 'block';
  });

})();
