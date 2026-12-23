/* Deck price engine, copied from the quote board's deck designer (index.html in the quote-board repo).
   Last copied 13 Dec 2026. Keep in step with it when prices or rates change there. Prices: Decking Perth online store, GST inclusive. */
(function(){'use strict';
const PRODUCTS = {
  // decking boards: w/t in mm, len in m (absent = sold per lineal metre), gap in mm, fix = fixing product, per = fixings per joist crossing
  merbau140rl:   {cat:'board', name:'Merbau 140 x 19 random length, raw', w:140, t:19, price:11.99, unit:'lm', gap:5, fix:'screwSS65', per:2, timber:1, col:'#9a4f2c'},
  merbau140rlo:  {cat:'board', name:'Merbau 140 x 19 random length, pre-oiled', w:140, t:19, price:14.48, unit:'lm', gap:5, fix:'screwSS65', per:2, timber:1, col:'#8a3f22'},
  merbau140fj:   {cat:'board', name:'Merbau 140 x 19 finger joined 5.7m', w:140, t:19, len:5.7, price:49.99, gap:5, fix:'screwSS65', per:2, timber:1, col:'#9a4f2c'},
  spotgum135rl:  {cat:'board', name:'Spotted Gum 135 x 19 random length', w:135, t:19, price:22.29, unit:'lm', gap:5, fix:'screwSS65', per:2, timber:1, col:'#a8835a'},
  blackbutt136rl:{cat:'board', name:'Blackbutt 136 x 22 random length', w:136, t:22, price:27.36, unit:'lm', gap:5, fix:'screwSS65', per:2, timber:1, col:'#c9a477'},
  jarrah135rl:   {cat:'board', name:'Jarrah 135 x 19 random length', w:135, t:19, price:18.69, unit:'lm', gap:5, fix:'screwSS65', per:2, timber:1, col:'#7d3221'},
  trexTranscend: {cat:'board', name:'Trex Transcend 140 x 25, 5.48m', w:140, t:25, len:5.48, price:209.99, gap:6, fix:'camoClips', per:1, col:'#7b6a5a'},
  trexLineage:   {cat:'board', name:'Trex Lineage 140 x 25, 5.48m', w:140, t:25, len:5.48, price:209.99, gap:6, fix:'camoClips', per:1, col:'#8a8580'},
  trexSelect:    {cat:'board', name:'Trex Select 140 x 22, 5.48m', w:140, t:22, len:5.48, price:178.99, gap:6, fix:'camoClips', per:1, col:'#8f7e6b'},
  msMeridian:    {cat:'board', name:'MoistureShield Meridian 140 x 25, 5.48m', w:140, t:25, len:5.48, price:164.99, gap:6, fix:'camoClips', per:1, col:'#76695c'},
  msVision:      {cat:'board', name:'MoistureShield Vision 140 x 25, 5.48m', w:140, t:25, len:5.48, price:199.99, gap:6, fix:'camoClips', per:1, col:'#6d5a4b'},
  msElevate:     {cat:'board', name:'MoistureShield Elevate 140 x 25, 6.10m', w:140, t:25, len:6.1, price:125.99, gap:6, fix:'camoClips', per:1, col:'#8b8378'},
  evaInfinity:   {cat:'board', name:'Eva-Last Infinity IS 135 x 25, 5.4m', w:135, t:25, len:5.4, price:88.79, gap:6, rip:61, fix:'camoClips', per:1, col:'#7f7a74'},
  evaPioneer:    {cat:'board', name:'Eva-Last Pioneer 145 x 21, 5.45m', w:145, t:21, len:5.45, price:209.99, gap:6, fix:'camoClips', per:1, col:'#9b7653'},
  evaApex:       {cat:'board', name:'Eva-Last Apex Plus 190 x 24, 5.45m', w:190, t:24, len:5.45, price:248.99, gap:6, fix:'camoClips', per:1, col:'#8c7a66'},
  everdeck:      {cat:'board', name:'Everdeck 137 x 23, 5.4m', w:137, t:23, len:5.4, price:126.99, gap:6, fix:'camoClips', per:1, col:'#7a6450'},
  modwoodNG:     {cat:'board', name:'ModWood Natural Grain 137 x 23, 5.4m', w:137, t:23, len:5.4, price:114.99, gap:6, fix:'camoClips', per:1, col:'#8d6e52'},
  modwoodXG:     {cat:'board', name:'ModWood Xtreme Guard 137 x 23, 5.4m', w:137, t:23, len:5.4, price:135.99, gap:6, fix:'camoClips', per:1, col:'#6f655c'},
  deckoVoyage:   {cat:'board', name:'Deckorators Voyage 140 x 22, 5.8m', w:140, t:22, len:5.8, price:211.99, gap:6, fix:'camoClips', per:1, col:'#7c6f63'},
  // framing, H3 MGP10 pine, priced per length
  'pine90x45':  {cat:'frame', name:'H3 pine MGP10 90 x 45', lengths:{3.6:26.99, 4.2:31.99, 4.8:35.99, 5.4:40.99, 6.0:48.99}},
  'pine90x35':  {cat:'frame', name:'H3 pine MGP10 90 x 35', lengths:{6.0:38.99}},
  'pine140x45': {cat:'frame', name:'H3 pine MGP10 140 x 45', lengths:{4.8:61.99, 6.0:76.99}},
  'pine190x45': {cat:'frame', name:'H3 pine MGP10 190 x 45', lengths:{4.8:82.99, 6.0:103.99}},
  postH4:       {cat:'frame', name:'H4 pine post 90 x 90', lengths:{2.4:66.99, 3.0:83.99, 3.6:99.99}},
  // footings and fixings
  stirrupL:     {cat:'fix', name:'Galv L stirrup 90 x 90', sizes:{100:8.19, 150:11.69, 200:8.89, 300:10.89, 450:12.59, 600:13.59}},
  concrete:     {cat:'fix', name:'Concrete dry-mix 20kg bag', price:7.99, unit:'bag'},
  mungo135:     {cat:'fix', name:'Mungo M10 x 135 galv framing anchor (wall plate to house)', price:3.79, unit:'each'},
  bolts:        {cat:'fix', name:'M10 x 100 cup head bolts, box of 50', price:25.99, unit:'box', pack:50},
  tripleGrip:   {cat:'fix', name:'Pryda triple grips galv, box of 50', price:46.69, unit:'box', pack:50},
  tape:         {cat:'fix', name:'Vapourseal joist tape 50mm x 20m', price:35.29, unit:'roll', pack:20},
  screwSS65:    {cat:'fix', name:'Decking screws 10g 65mm 304SS, box of 1000', price:170.49, unit:'box', pack:1000},
  camoClips:    {cat:'fix', name:'CAMO Edge hidden clips with screws (25 m² box of 450)', price:439.99, unit:'box', pack:450, perUse:1},
  capTor:       {cat:'fix', name:'Colour matched screws, Cap-Tor xd epoxy 10g x 65mm, pack of 100', price:57.09, unit:'pack', pack:100},
  // fascia
  fasciaMerbau188: {cat:'fascia', name:'Merbau fascia 188 x 30', lengths:{3.0:166.67, 3.6:200.01, 4.2:233.34, 4.8:266.68, 5.4:300.01, 6.0:333.35}},
  fasciaPine188:   {cat:'fascia', name:'Primed pine fascia 188 x 30', lengths:{3.6:90.79, 4.2:105.99, 4.8:121.09, 5.4:136.19, 6.0:151.39, 7.2:181.59}},
  fasciaEva150:    {cat:'fascia', name:'Eva-Last Infinity fascia 150 x 12', lengths:{4.8:83.99}},
  // finishing
  oil10:        {cat:'other', name:'Intergrain Ultradeck timber oil 10L', price:342.99, unit:'tin'},
  cutekCD50:    {cat:'other', name:'Cutek Extreme CD50 oil 10L', price:391.99, unit:'tin'},
  equisolE365:  {cat:'other', name:'Equisol Pro E365 decking oil 10L', price:391.99, unit:'tin'},
  ultraprep:    {cat:'other', name:'Intergrain UltraPrep timber cleaner 10L', price:162.99, unit:'tin'}
};
const RESTO_OILS = [['oil10','Intergrain Ultradeck'],['cutekCD50','Cutek Extreme CD50'],['equisolE365','Equisol Pro E365']];
const FASCIAS = [['none','No fascia'],['edge','Square edge boards to match the decking'],['fasciaMerbau188','Merbau fascia 188 x 30'],['fasciaPine188','Primed pine fascia 188 x 30'],['fasciaEva150','Eva-Last fascia 150 x 12']];
// Hyne T3 Green+ MGP10 deck joist table, maximum span in mm at 450 centres: [single span, continuous span]
const JOIST_SPANS = {'90x35':[900,1500], '90x45':[1400,1800], '140x45':[2600,3000], '190x45':[3600,4100]};
const DEFAULT_RULES = {joistSpacing:400, joistSize:'90x45', bearerSize:'90x45', postSpacing:1200, bearerInset:150, waste:5, wasteLm:10, concreteBags:2, rise:175, going:290, oilCover:12, coats:2, cleanCover:80, screwsM2:30, bearerPly:2, breakEvery:5400, wallFix:850, maxOverhang:450, balPost:1500};
const DEFAULT_RATES = {markup:0, smallUnder:20, buildM2Small:200, buildM2:200, frameLm:0, fasciaLm:0, stepLm:180, balustradeLm:380, redeckM2:90, redeckDemoM2:20, demoM2:45, skipBin:450, oilM2:25,
  washM2:8, sandM2:30, sandHeavyM2:42, consumM2:4, punchM2:6, rescrewM2:25, boardLm:30, stepResto:50, railLm:25, costHour:79};
const RULE_TEXT = {joistSpacing:'Joist spacing (mm)', joistSize:'Joist size', bearerSize:'Bearer size', postSpacing:'Footing spacing along a bearer (mm)', bearerInset:'Joist overhang past the end bearer (mm)',
  waste:'Waste on boards sold by length (%)', wasteLm:'Waste on random length boards (%)', concreteBags:'Concrete bags per footing', rise:'Step rise (mm)', going:'Step going (mm)', oilCover:'Oil coverage (m² per litre per coat)', coats:'Coats of oil',
  cleanCover:'Restoration: deck cleaner coverage (m² per 10L tin)', screwsM2:'Restoration: screws per m² for a full re-screw', bearerPly:'Boards per bearer (2 = double, e.g. 2 x 90 x 45)', breakEvery:'Longest board run before a breaker board goes in (mm)', wallFix:'Wall plate: mungo spacing into the house (mm)', maxOverhang:'Most the joists can hang past the outside bearer (mm)', balPost:'Balustrade: most between posts (mm)'};
const RATE_TEXT = {markup:'Markup on materials (%)', smallUnder:'Small deck is under this size (m²)', buildM2Small:'Build labour per m², small deck', buildM2:'Build labour per m², bigger deck', frameLm:'Picture frame labour per metre (0 = in the m² rate)', fasciaLm:'Fascia labour per metre (0 = in the m² rate)', stepLm:'Steps labour per metre of tread',
  balustradeLm:'Balustrade per metre (supply and install)', redeckM2:'Re-deck: supply and install new boards on the existing frame, labour per m²', redeckDemoM2:'Re-deck: remove and dispose of old decking boards, per m²', demoM2:'Demolition per m²', skipBin:'Skip bin, each', oilM2:'Oiling labour per m², re-decks and restorations (new decks: in the build rate)',
  washM2:'Restoration: pressure wash and clean per m²', sandM2:'Restoration: sanding per m² (light weathering)', sandHeavyM2:'Restoration: sanding per m² (heavy, grey or cupped)',
  consumM2:'Restoration: sanding discs and consumables per m²', punchM2:'Restoration: punch nails and fix loose boards per m²', rescrewM2:'Restoration: re-screw the whole deck per m²',
  boardLm:'Restoration: replace damaged boards, labour per metre', stepResto:'Restoration: sand and oil steps, per step', railLm:'Restoration: sand and oil handrail or balustrade, per metre',
  costHour:'Job actuals: what one person-hour on site costs you (wages, super, comp, overheads)'};
function rules(){ return DEFAULT_RULES; }
function rates(){ return DEFAULT_RATES; }
function prod(k){ return PRODUCTS[k]; }
function priceOf(k, size){ const p = PRODUCTS[k], multi = p.lengths || p.sizes; if (size == null) return p.price; const z = Object.keys(multi).find(x => +x === +size); return z == null ? 0 : multi[z]; }
function mm(n){ return Math.round(n).toLocaleString('en-AU'); }
function m2(n){ return (Math.round(n * 10) / 10).toLocaleString('en-AU'); }
function pl(n){ return n === 1 ? '' : 's'; }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function bbox(P){
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const b = {x0: Math.min.apply(null, xs), y0: Math.min.apply(null, ys), x1: Math.max.apply(null, xs), y1: Math.max.apply(null, ys)};
  b.w = b.x1 - b.x0; b.h = b.y1 - b.y0; return b;
}
function polyArea(P){ let a = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; }); return a / 2; }
// a deck outline can carry cut-outs (a pool, a spa) as P.holes: lists of corners. Every test below skips them.
const rings = P => [P].concat(P.holes || []);
function inside(P, x, y){
  let c = false;
  rings(P).forEach(Q => {
    for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) {
      const a = Q[i], b = Q[j];
      if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
  });
  return c;
}
// where a line crosses the deck: horiz = the line y = c, otherwise x = c. Returns [from, to] pieces along the line
function cutAt(P, horiz, c){
  const xs = [];
  rings(P).forEach(Q => Q.forEach((p, i) => {
    const q = Q[(i + 1) % Q.length];
    const pa = horiz ? p[1] : p[0], qa = horiz ? q[1] : q[0], pb = horiz ? p[0] : p[1], qb = horiz ? q[0] : q[1];
    if ((pa <= c && qa > c) || (qa <= c && pa > c)) xs.push(pb + (c - pa) / (qa - pa) * (qb - pb));
  }));
  xs.sort((a, b) => a - b);
  const out = [];
  for (let i = 0; i + 1 < xs.length; i += 2) if (xs[i + 1] - xs[i] > 1) out.push([xs[i], xs[i + 1]]);
  return out;
}
function andSegs(A, B){
  const out = [];
  A.forEach(a => B.forEach(b => { const s = Math.max(a[0], b[0]), e = Math.min(a[1], b[1]); if (e - s > 1) out.push([s, e]); }));
  return out;
}
// the same line, but on the deck shrunk in by r all round (the field inside a picture frame)
function erodedCut(P, horiz, c, r){
  let S = cutAt(P, horiz, c);
  const at = [c - r, c + r];
  rings(P).forEach(Q => Q.forEach(p => { const a = horiz ? p[1] : p[0]; if (a > c - r && a < c + r) at.push(a - 0.5, a + 0.5); }));
  at.forEach(y => { S = andSegs(S, cutAt(P, horiz, y)); });
  return S.map(s => [s[0] + r, s[1] - r]).filter(s => s[1] - s[0] > 1);
}
function insetPoly(P, r){ // the outline moved in by r all round, mitred at the corners
  const n = P.length, nrm = i => { const p = P[i], q = P[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, v = [-(q[1] - p[1]) / L, (q[0] - p[0]) / L];
    return inside(P, (p[0] + q[0]) / 2 + v[0] * 10, (p[1] + q[1]) / 2 + v[1] * 10) ? v : [-v[0], -v[1]]; };
  return P.map((p, i) => { const a = nrm((i - 1 + n) % n), b = nrm(i), m = r / Math.max(0.2, 1 + a[0] * b[0] + a[1] * b[1]); return [p[0] + m * (a[0] + b[0]), p[1] + m * (a[1] + b[1])]; });
}
function joinSegs(S){ // pieces along one line, with overlapping ones made into one
  const out = []; S.slice().sort((a, b) => a[0] - b[0]).forEach(s => { const l = out[out.length - 1]; if (l && s[0] <= l[1] + 1) l[1] = Math.max(l[1], s[1]); else out.push([s[0], s[1]]); });
  return out;
}
/* Fitting whole boards across the deck. The gaps never go under the board's normal gap. They open up by as much as 1mm on their own
   when that lets whole boards fill the deck, and further when the design says so (fitWide). Otherwise the last board is ripped to fit.
   A strip thinner than 50mm (or the board maker's own limit) is flagged, with the moves that would get rid of it. P is in working space, rows run along x. */
const RIP_MIN = 50, GAP_MAX = {timber: 8, clip: 10};
function boardFit(d, P, bb, bp){
  const g0 = bp.gap, w = bp.w, min = Math.max(RIP_MIN, bp.rip || 0), max = bp.timber ? GAP_MAX.timber : GAP_MAX.clip, n = P.length, fr = !!d.frame, r1 = x => Math.round(x * 10) / 10;
  const flats = [];
  P.forEach((p, i) => { const q = P[(i + 1) % n]; if (Math.abs(p[1] - q[1]) >= 1 || Math.abs(p[0] - q[0]) < 100) return;
    const f = flats.find(x => Math.abs(x.y - p[1]) < 1), house = d.house.indexOf(i) >= 0;
    if (f) { f.sides.push(i + 1); f.house = f.house || house; } else flats.push({y: p[1], sides: [i + 1], house: house, below: inside(P, (p[0] + q[0]) / 2, p[1] + 2)}); });
  const first = flats.find(f => Math.abs(f.y - bb.y0) < 1), end = flats.find(f => Math.abs(f.y - bb.y1) < 1);
  const out = {gap: g0, std: g0, min: min, max: max, rip: 0, wide: 0, issues: [], opened: false};
  if (first && end) {
    const D = bb.h - (fr ? 2 * w : 0), e = fr ? 1 : -1, k = Math.floor((D - e * g0) / (w + g0) + 1e-6), gaps = k + e;
    if (k > 0 && gaps > 0) {
      const need = (D - k * w) / gaps, rip = D - k * w - gaps * g0 - g0; // what is left for one more board after its own gap
      if (need <= g0 + 1 + 1e-6 || (rip < 3 && need <= max)) out.gap = need;
      else if (rip < min) { if (need <= max) out.wide = need; if (d.fitWide && need <= max) { out.gap = need; out.opened = true; } }
    }
  }
  const g = out.gap, cv = w + g, fw = fr ? cv : 0;
  flats.forEach(f => {
    if (f === first) return;
    const y = f.y + (f.below ? fw : -fw), k = Math.floor((y - bb.y0 - fw) / cv + 1e-9), a = bb.y0 + fw + k * cv, isEnd = f === end;
    if (k < 0 || y - a >= w) return; // the edge lands in a gap
    const s = f.below ? a + w - y : y - a; if (s < 3 || s > w - 1) return;
    if (isEnd) out.rip = s;
    if (s >= min) return;
    const by = f.below ? [-Math.floor(y - a), Math.floor(s + g)] : [-Math.floor(s + g), Math.ceil(w - s)];
    const mv = !f.house ? {at: f.y, sides: f.sides, sg: 1} : first && !first.house ? {at: bb.y0, sides: first.sides, sg: -1} : null;
    const name = 'side' + (f.sides.length > 1 ? 's ' : ' ') + f.sides.join(' and ');
    out.issues.push({end: isEnd, w: s, name: name, house: f.house, moves: mv ? by.filter(x => x && bb.h + x > 600).sort((p, q) => Math.abs(p) - Math.abs(q)).map(x => ({at: mv.at, by: x * mv.sg, deeper: x, sides: mv.sides})) : [],
      text: 'Thin strip: the board along ' + name + ' would be ripped to ' + Math.round(s) + 'mm, under the ' + min + 'mm minimum' + (bp.rip > RIP_MIN ? ' the board maker sets' : '') + '. Fix it under the Boards drawing.'});
  });
  out.gapTxt = r1(g);
  return out;
}
/* cut-outs in the deck (a pool, a spa, a tree): rectangles in plan, x and y on the same page as the deck corners */
function holeRing(h){ return [[h.x, h.y], [h.x + h.w, h.y], [h.x + h.w, h.y + h.h], [h.x, h.y + h.h]]; }
function holeOk(d, h){ // wholly inside the deck, with room for the frame round it
  return h.w >= 100 && h.h >= 100 && holeRing(h).every(p => inside(d.pts, p[0] + (p[0] > h.x ? -1 : 1), p[1] + (p[1] > h.y ? -1 : 1))) &&
    !d.pts.some(p => p[0] > h.x && p[0] < h.x + h.w && p[1] > h.y && p[1] < h.y + h.h);
}
function holesOf(d){ // the ones that fit, and don't overlap one already taken
  const out = [];
  (d.holes || []).forEach(h => { if (holeOk(d, h) && !out.some(o => h.x < o.x + o.w && h.x + h.w > o.x && h.y < o.y + o.h && h.y + h.h > o.y)) out.push(h); });
  return out;
}
function holeEdges(h){ // each side, with the way into the hole (out of the deck) and into the deck
  const c = holeRing(h), cx = h.x + h.w / 2, cy = h.y + h.h / 2;
  return c.map((a, i) => { const b = c[(i + 1) % 4], len = Math.hypot(b[0] - a[0], b[1] - a[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let n = [(b[1] - a[1]) / len, -(b[0] - a[0]) / len]; if ((cx - m[0]) * n[0] + (cy - m[1]) * n[1] < 0) n = [-n[0], -n[1]];
    return {a: a, b: b, len: len, out: n, inn: [-n[0], -n[1]], hole: h}; });
}
function shiftHoles(d, dx, dy){ (d.holes || []).forEach(h => { h.x += dx; h.y += dy; }); }
// cut a list of pieces (mm) from stock lengths (mm), reusing offcuts. lap = overlap where a piece is longer than any stock
function packPieces(pieces, stock, lap){
  const out = {}; cutPlan(pieces, stock, lap).forEach(b => { out[b.L] = (out[b.L] || 0) + 1; }); return out;
}
// the same packing, keeping which piece comes out of which length. A piece is a number or {len, label}.
// Longest pieces first, each from the tightest offcut that fits (offcuts under 300 are scrap), else a new length.
function cutPlan(pieces, stock, lap, even){
  stock = stock.slice().sort((a, b) => a - b);
  const max = stock[stock.length - 1], list = [], boards = [];
  pieces.forEach(pc => {
    const lab = pc && typeof pc === 'object' ? pc.label : ''; let p = Math.round(pc && typeof pc === 'object' ? pc.len : pc), join = 0;
    if (p > max && even) { // too long for one length, split evenly (sometimes cheaper: two 4.2s for an 8m run)
      const n = Math.ceil((p - (lap || 0)) / (max - (lap || 0))), each = Math.ceil((p + (n - 1) * (lap || 0)) / n);
      for (let i = 0; i < n; i++) list.push({len: each, label: lab, join: lap ? 2 : 1});
    } else if (p > max) { // too long for one length: full lengths, then the short piece left over, which can come out of an offcut
      // (a 6m run from 5.4m boards is 5.4m + 0.6m, not two 3m pieces that each need a new board). Joins overlap by lap.
      const lp = lap || 0, parts = []; let rest = p;
      while (rest > max) { parts.push(max); rest -= max - lp; }
      if (rest < 600 && parts.length) { const k = 600 - rest; parts[parts.length - 1] -= k; rest += k; } // no stubs under 600 at a join
      parts.push(rest);
      parts.forEach(x => list.push({len: Math.ceil(x), label: lab, join: lap ? 2 : 1}));
    } else if (p > 20) list.push({len: p, label: lab, join: join});
  });
  list.sort((a, b) => b.len - a.len).forEach(pc => {
    let best = -1;
    boards.forEach((b, i) => { if (b.reuse && b.left >= pc.len && (best < 0 || b.left < boards[best].left)) best = i; });
    if (best >= 0) { const b = boards[best]; b.cuts.push(pc); b.left -= pc.len + 5; return; }
    const L = stock.find(s => s >= pc.len) || max;
    boards.push({L: L, cuts: [pc], left: L - pc.len - 5, reuse: L - pc.len - 5 >= 300});
  });
  boards.forEach(b => { b.left = Math.max(0, b.left); });
  return boards;
}
/* cutting list for the frame: what to cut, and which lengths to cut it from */
function cutListHtml(g, print){
  if (!g.cuts || !g.cuts.length) return '';
  let h = '';
  g.cuts.forEach(c => {
    const pcs = {}; c.boards.forEach(b => b.cuts.forEach(p => { const k = p.len + '|' + p.label + '|' + p.join; pcs[k] = pcs[k] || {len: p.len, label: p.label, join: p.join, n: 0}; pcs[k].n++; }));
    const pl = Object.values(pcs).sort((a, b) => b.len - a.len || a.label.localeCompare(b.label));
    const pat = {}; c.boards.forEach(b => { const cs = b.cuts.map(p => p.len); const k = b.L + '|' + cs.join(','); pat[k] = pat[k] || {L: b.L, cs: cs, left: b.left, n: 0}; pat[k].n++; });
    const pt = Object.values(pat).sort((a, b) => b.L - a.L || b.cs[0] - a.cs[0]);
    const stockN = {}; c.boards.forEach(b => { stockN[b.L] = (stockN[b.L] || 0) + 1; });
    h += '<h3 style="margin:14px 0 2px">' + esc(c.role) + '</h3><p class="meta" style="margin:0 0 6px">' + esc(c.name) + ' · buy ' +
      Object.keys(stockN).sort((a, b) => b - a).map(L => stockN[L] + ' x ' + (L / 1000).toFixed(1) + 'm').join(', ') + '</p>';
    h += '<div class="cutgrid"><div class="tablewrap"><table class="cuttab"><thead><tr><th>Qty</th><th>Cut to</th><th>For</th></tr></thead><tbody>' +
      pl.map(p => '<tr><td><b>' + p.n + '</b></td><td><b>' + mm(p.len) + '</b></td><td>' + esc(p.label) + (p.join ? ' <span class="meta">(' + (p.join === 2 ? 'joined, lapped 300 over a bearer' : /wall plate/i.test(p.label) ? 'joined end to end, a mungo each side of the join' : 'joined end to end over a footing') + ')</span>' : '') + '</td></tr>').join('') + '</tbody></table></div>' +
      '<div class="tablewrap"><table class="cuttab"><thead><tr><th>Qty</th><th>From a</th><th>Cut</th><th>Offcut</th></tr></thead><tbody>' +
      pt.map(p => '<tr><td><b>' + p.n + '</b></td><td>' + (p.L / 1000).toFixed(1) + 'm</td><td>' + p.cs.map(mm).join(' + ') + '</td><td class="meta">' + (p.left >= 20 ? mm(p.left) : '-') + '</td></tr>').join('') + '</tbody></table></div></div>';
  });
  return h + '<p class="meta" style="margin-top:6px">Lengths in mm, edge to edge as drawn, allowing 5mm per saw cut. Where joists sit between rim joists, take the rim thickness off each end. Check on site before cutting.</p>';
}

// where breaker boards go by default: one every 5.4m (your setting) measured from the start edge of the deck.
// boardLen = the stock length of set-length boards (0 for random length). A run that fits in one board
// (allowing 50mm to square the ends) needs no breaker, even if it's over the 5.4m setting.
// If that leaves a short piece at the far end, the breakers are spread evenly only when two of the even pieces
// still come out of one board; otherwise the short piece stays, as it's cut from offcuts and costs no extra boards.
function autoBreaks(w, every, cover, fw, boardLen){
  fw = fw || 0; boardLen = +boardLen || 0;
  const field = w - 2 * fw; if (field <= Math.max(every, boardLen - 50)) return [];
  const n = Math.ceil((field + cover) / (every + cover)) - 1, out = [];
  for (let k = 1; k <= n; k++) out.push(k * every + (k - 1) * cover);
  const last = w - fw - (out[n - 1] + cover), piece = (field - n * cover) / (n + 1);
  if (last < 1000 && (!boardLen || 2 * piece + 5 <= boardLen)) { out.length = 0; for (let k = 1; k <= n; k++) out.push(Math.round((fw + k * piece + (k - 1) * cover) / 50) * 50); }
  return out;
}
// a repeatable random number list, so a design always draws the same board lengths
function seeded(seed){
  let h = 2166136261; String(seed).split('').forEach(ch => { h = Math.imul(h ^ ch.charCodeAt(0), 16777619); });
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
}
/* butt joins in the field boards. Every join lands on a joist; the next row never joins on the same or the next joist,
   two rows over never on the same one. Random length boards get a mix of lengths, set length boards only join when a run is longer than a board. */
function boardJoins(rows, jcs, jGap, randomLen, boardLen, seed){
  const rnd = seeded(seed), inner = jcs.slice(1, -1), minL = randomLen ? 1800 : 1200, maxL = randomLen ? 4800 : boardLen;
  const prev = [[], []], clash = (j, k) => prev[k].some(q => Math.abs(q - j) < (k ? 0.5 : 1.5) * jGap);
  return rows.map(r => {
    const js = [];
    r.segs.forEach(s => {
      let pos = s[0], guard = 0;
      while (guard++ < 50) {
        const want = randomLen ? minL + rnd() * (maxL - minL) : maxL;
        if (s[1] - pos <= (randomLen ? want : maxL) + 1) break;
        const c = inner.filter(j => j >= pos + minL && j <= pos + Math.max(want, minL + jGap) && j <= pos + maxL && s[1] - j >= Math.min(minL, 900));
        const ok = c.filter(j => !clash(j, 0) && !clash(j, 1)), ok1 = c.filter(j => !clash(j, 0));
        const pool = ok.length ? ok : ok1.length ? ok1 : c;
        let pick = pool.length ? pool[Math.min(pool.length - 1, Math.floor(pool.length * (0.4 + 0.6 * rnd())))] : inner.filter(j => j > pos + 300 && j <= pos + maxL).pop();
        if (pick == null) break;
        js.push(pick); pos = pick;
      }
    });
    prev[1] = prev[0]; prev[0] = js;
    return js;
  });
}
/* the whole take-off: geometry, quantities and prices for one design */
function dzCalc(d){
  const R = rules(), RT = rates(), swap = d.dir === 'v';
  const toP = p => swap ? [p[1], p[0]] : [p[0], p[1]];
  const P = d.pts.map(toP), n = P.length, bb = bbox(P);
  const HO = holesOf(d); P.holes = HO.map(h => holeRing(h).map(toP));
  const HE = P.holes.map(r => r.map((p, i) => { const q = r[(i + 1) % r.length]; return {a: p, b: q, len: Math.hypot(q[0] - p[0], q[1] - p[1]), cut: 1}; })).flat(), holePerim = HE.reduce((s, e) => s + e.len, 0);
  const bp = prod(d.board) || prod('merbau140rl'), byLm = bp.unit === 'lm';
  const BF = boardFit(d, P, bb, bp), gap = BF.gap, cover = bp.w + gap;
  const edges = P.map((p, i) => { const q = P[(i + 1) % n]; return {i: i, a: p, b: q, len: Math.hypot(q[0] - p[0], q[1] - p[1]), house: d.house.indexOf(i) >= 0}; });
  const perim = edges.reduce((s, e) => s + e.len, 0), exposed = edges.filter(e => !e.house), exposedLen = exposed.reduce((s, e) => s + e.len, 0);
  const holeArea = HO.reduce((s, h) => s + h.w * h.h, 0) / 1e6, area = Math.abs(polyArea(P)) / 1e6 - holeArea, framePerim = perim + holePerim;
  const warn = [];
  (d.holes || []).forEach(h => { if (HO.indexOf(h) < 0) warn.push((h.name || 'A cut-out') + ' doesn\x27t fit inside the deck' + ((d.holes || []).some(o => o !== h && HO.indexOf(o) >= 0 && h.x < o.x + o.w && h.x + h.w > o.x && h.y < o.y + o.h && h.y + h.h > o.y) ? ' or overlaps another cut-out' : '') + ', so it\x27s left out. Move it or make it smaller.'); });
  // board rows run along x (in working space)
  const fw = d.frame ? cover : 0, rows = [];
  // where the edge of the field changes: each row is looked at in strips between these, so a board that only partly fits is still there, cut to suit
  const flatYs = []; rings(P).forEach(Q => Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length]; if (Math.abs(p[1] - q[1]) < 1) flatYs.push(p[1] - fw, p[1] + fw); }));
  // angled and curved sides: cut on the true inside line of the picture frame, so each board reaches its long point
  const sloped = P.some((p, i) => { const q = P[(i + 1) % n]; return Math.abs(p[0] - q[0]) >= 1 && Math.abs(p[1] - q[1]) >= 1; }), field = sloped ? insetPoly(P, fw) : null;
  if (field) field.holes = HO.map(h => holeRing({x: h.x - fw, y: h.y - fw, w: h.w + 2 * fw, h: h.h + 2 * fw}).map(toP));
  for (let a = bb.y0 + fw; a < bb.y1 - fw - 3; a += cover) {
    const at = [a].concat(flatYs.filter(y => y > a + 1 && y < a + bp.w - 1).sort((p, q) => p - q), [a + bp.w]), parts = [];
    for (let i = 0; i + 1 < at.length; i++) {
      const y0 = at[i], y1 = at[i + 1]; if (y1 - y0 < 3) continue;
      const cut = y => fw ? erodedCut(P, true, y, fw) : cutAt(P, true, y), m = cut((y0 + y1) / 2);
      const all = m.concat(...(field ? [cutAt(field, true, y0 + 1), cutAt(field, true, y1 - 1)] : [cut(y0 + 1), cut(y1 - 1)]));
      if (all.length) parts.push({a: y0, b: y1, segs: m, all: all});
    }
    if (parts.length) rows.push({c: a + cover / 2, a: parts[0].a, b: parts[parts.length - 1].b, parts: parts, segs: joinSegs(parts.map(p => p.all).flat())});
  }
  // breaker boards: a board laid across the run, measured from the start edge of the deck along the boards
  const bw = cover - gap, brkAuto = !Array.isArray(d.breaks), every = +R.breakEvery || 5400;
  let brk = brkAuto ? autoBreaks(bb.w, every, cover, fw, byLm ? 0 : (bp.len || 0) * 1000) : d.breaks.map(Number);
  brk = brk.filter(p => p >= 300 && p <= bb.w - bw - 300).sort((a, b) => a - b);
  const breakers = brk.map(p => { const x = bb.x0 + p, c = x + bw / 2; return {p: p, x: x, c: c, segs: field ? joinSegs(cutAt(field, false, x + 1).concat(cutAt(field, false, c), cutAt(field, false, x + bw - 1))) : fw ? erodedCut(P, false, c, fw) : cutAt(P, false, c)}; }).filter(b => b.segs.length);
  if (breakers.length) rows.forEach(r => {
    let segs = r.segs;
    breakers.forEach(b => { segs = segs.flatMap(s => s[1] <= b.x - gap || s[0] >= b.x + bw + gap ? [s] : [[s[0], b.x - gap], [b.x + bw + gap, s[1]]].filter(q => q[1] - q[0] > 20)); });
    r.segs = segs;
  });
  const runs = []; rows.forEach(r => r.segs.forEach(s => runs.push(s[1] - s[0])));
  const longest = runs.length ? Math.max(...runs) : 0;
  if (d.kind !== 'resto') BF.issues.forEach(x => warn.push(x.text));
  if (!byLm && bp.len && longest > bp.len * 1000 + 1) warn.push('The longest board run is ' + (longest / 1000).toFixed(2) + 'm but the boards are ' + bp.len + 'm. Add a breaker board, or slide the one you have.');
  // joists run across the boards
  const jSize = d.joist || R.joistSize, bSize = d.bearer || R.bearerSize;
  const jDepth = +jSize.split('x')[0], bDepth = +bSize.split('x')[0];
  const nJ = Math.max(1, Math.ceil(bb.w / R.joistSpacing)), jGap = bb.w / nJ, joists = [];
  for (let i = 1; i < nJ; i++) { const c = bb.x0 + i * jGap; const segs = cutAt(P, false, c); if (segs.length) joists.push({c: c, segs: segs}); }
  // a joist under each side of every breaker board, so the field board ends and the breaker both land on timber
  breakers.forEach(b => [b.x - gap / 2, b.x + bw + gap / 2].forEach(c => { const segs = cutAt(P, false, c); if (segs.length) joists.push({c: c, segs: segs, brk: 1}); }));
  // bearers run with the boards, under every edge the joists end on, close enough together for the joist span table.
  // A side against the house can take a wall plate (mungoed to the wall) instead of a bearer on footings.
  const span = JOIST_SPANS[jSize] || JOIST_SPANS['90x45'], inset = R.bearerInset, wallOn = d.wallPlate !== false, cands = [];
  edges.concat(HE).forEach(e => { if (Math.abs(e.a[1] - e.b[1]) < 1 && e.len > 1) {
    const mx = (e.a[0] + e.b[0]) / 2, y = e.a[1], inward = inside(P, mx, y + 1);
    if (wallOn && e.house) cands.push({y: y + (inward ? 23 : -23), wall: 1});
    else cands.push({y: inward ? y + inset : y - inset});
  } });
  if (!cands.length) cands.push({y: bb.y0 + inset}, {y: bb.y1 - inset});
  cands.sort((a, b) => a.y - b.y);
  const ys = []; cands.forEach(c => { const last = ys[ys.length - 1]; if (!last || c.y - last.y > 150) ys.push(c); else if (c.wall) last.wall = 1, last.y = c.y; });
  const walls = ys.filter(c => c.wall);
  let lines;
  if (Array.isArray(d.bearerPos)) lines = walls.concat(d.bearerPos.map(Number).filter(v => v > 0 && v < bb.h).map(v => ({y: bb.y0 + v})));
  else {
    lines = []; ys.forEach((c, i) => { if (i) { const g = c.y - ys[i - 1].y, k = Math.ceil(g / span[1]); for (let j = 1; j < k; j++) lines.push({y: ys[i - 1].y + g * j / k}); } lines.push(c); });
    if (lines.length === 2 && lines[1].y - lines[0].y > span[0]) lines.splice(1, 0, {y: (lines[0].y + lines[1].y) / 2});
  }
  lines.sort((a, b) => a.y - b.y);
  // span check: joists between supports, and how far they hang past the outside ones
  const maxOver = +R.maxOverhang || 450, spanIssues = [];
  lines.forEach((c, i) => { if (i && c.y - lines[i - 1].y > span[1] + 1) spanIssues.push('The gap between supports ' + i + ' and ' + (i + 1) + ' is ' + mm(c.y - lines[i - 1].y) + 'mm, over the ' + mm(span[1]) + 'mm the ' + jSize + ' joists can span.'); });
  if (lines.length) {
    const o1 = lines[0].y - bb.y0, o2 = bb.y1 - lines[lines.length - 1].y;
    if (!lines[0].wall && o1 > maxOver + 1) spanIssues.push('The joists hang ' + mm(o1) + 'mm past the first bearer, more than the ' + mm(maxOver) + 'mm allowed.');
    if (!lines[lines.length - 1].wall && o2 > maxOver + 1) spanIssues.push('The joists hang ' + mm(o2) + 'mm past the last bearer, more than the ' + mm(maxOver) + 'mm allowed.');
  }
  spanIssues.forEach(w => warn.push(w));
  const bys = lines.map(c => c.y);
  const bearers = [], foot = [], wallPieces = []; let mungos = 0;
  lines.forEach(c => {
    const y = c.y;
    if (c.wall) {
      const segs = cutAt(P, true, y).filter(s => s[1] - s[0] > 100); if (!segs.length) return;
      const b = {c: y, segs: segs, posts: [], wall: 1, fix: 0};
      segs.forEach(s => { const len = s[1] - s[0], k = Math.max(2, Math.ceil(len / (+R.wallFix || 850)) + 1); b.fix += k; b.each = len / (k - 1); wallPieces.push({len: len, label: 'Wall plate'}); });
      mungos += b.fix; bearers.push(b); return;
    }
    const segs = cutAt(P, true, y).map(s => [s[0] + inset, s[1] - inset]).filter(s => s[1] - s[0] > 100);
    if (!segs.length) return;
    const b = {c: y, segs: segs, posts: []};
    segs.forEach(s => {
      const len = s[1] - s[0], k = Math.max(2, Math.ceil(len / R.postSpacing) + 1);
      for (let i = 0; i < k; i++) { const x = s[0] + len * i / (k - 1); foot.push([x, y]); b.posts.push(x); }
      b.each = len / (k - 1);
    });
    bearers.push(b);
  });
  let jb = 0; joists.forEach(j => bys.forEach(y => { if (inside(P, j.c, y)) jb++; })); jb += bearers.reduce((s, b) => s + b.segs.length * 2, 0);
  let bj = 0; runs.forEach(r => { bj += Math.floor(r / jGap) + 1; }); // field boards crossing joists
  const ply = Math.max(1, Math.round(+d.bearerPly || +R.bearerPly || 1)), bLabel = (ply > 1 ? ply + ' x ' : '') + bSize.replace('x', ' x ');
  // height: bearers sit on stirrups or posts under the joists
  const clear = d.height - bp.t - jDepth - bDepth;
  if (clear < 0) warn.push('Too low for bearers under joists (needs ' + mm(bp.t + jDepth + bDepth) + 'mm). Hang the joists off the bearers or use a low profile frame, and adjust the take-off.');

  // ---- materials ----
  const L = [];
  const cuts = [];
  const add = (grp, k, name, qty, each, unit) => { if (qty > 0) L.push({grp: grp, k: k, name: name, qty: qty, each: each, unit: unit || '', cost: qty * each}); };
  const addPieces = (grp, k, pieces, lap, role) => {
    const p = prod(k), lens = Object.keys(p.lengths).map(Number);
    // work it out both ways (full lengths plus offcuts, or even splits) and buy whichever costs less
    const costOf = pl => pl.reduce((s, b) => s + priceOf(k, (b.L / 1000).toFixed(1)), 0), stk = lens.map(x => Math.round(x * 1000));
    const pA = cutPlan(pieces, stk, lap), pB = cutPlan(pieces, stk, lap, true), plan = costOf(pB) < costOf(pA) ? pB : pA, out = {};
    plan.forEach(b => { out[b.L] = (out[b.L] || 0) + 1; });
    if (grp === 'Frame' && plan.length) cuts.push({role: role || p.name, name: p.name, boards: plan});
    Object.keys(out).sort((a, b) => a - b).forEach(mmL => { const len = (+mmL / 1000).toFixed(1); add(grp, k, (role ? role + ': ' : '') + p.name + ', ' + len + 'm', out[mmL], priceOf(k, len), 'lengths'); });
  };
  // boards. Grooved boards go in the field (and step treads) on hidden clips. Composite ranges also come as square edge
  // boards, the same size and price, used for the picture frame, breakers, step risers and fascia, screwed with colour matched screws.
  const fieldPieces = runs.slice(), edgePieces = [];
  if (fw) edges.concat(HE).forEach(e => edgePieces.push(e.len));
  breakers.forEach(b => b.segs.forEach(s => edgePieces.push(s[1] - s[0])));
  let stepBoards = 0, stepLm = 0, edgeScrews = 0, treadCross = 0; const stringers = [];
  d.steps.forEach(s => {
    const w = +s.w || 0, k = Math.max(1, +s.n || 1); if (!w) return;
    for (let i = 0; i < k; i++) { fieldPieces.push(w, w); edgePieces.push(w); } // two boards per tread and one on the riser
    stepBoards += k * 3; stepLm += w * k / 1000;
    const SG = stepGeom(d, s), len = SG.sLen, cnt = SG.stringers; SG.issues.forEach(x => warn.push('Steps: ' + x));
    for (let i = 0; i < cnt; i++) stringers.push(len);
    treadCross += k * 2 * cnt; edgeScrews += k * cnt * 2;
  });
  const fRows = d.fascia === 'edge' ? (+d.fasciaRows || Math.max(1, Math.min(3, Math.ceil((d.height - bp.t - 40) / cover)))) : 0;
  if (fRows) exposed.forEach(e => { for (let i = 0; i < fRows; i++) edgePieces.push(e.len); });
  const fieldLm = fieldPieces.reduce((s, p) => s + p, 0) / 1000, edgeLm = edgePieces.reduce((s, p) => s + p, 0) / 1000, boardLm = fieldLm + edgeLm;
  const sq = !bp.timber; // composites have a square edge version
  const boardsFor = pcs => Math.min(cutPlan(pcs, [bp.len * 1000], 0).length, cutPlan(pcs, [bp.len * 1000], 0, true).length); // fewest boards, offcuts reused
  if (byLm) add('Decking', d.board, bp.name, Math.ceil(boardLm * (1 + R.wasteLm / 100)), priceOf(d.board), 'lm');
  else if (!sq) add('Decking', d.board, bp.name, Math.ceil(boardsFor(fieldPieces.concat(edgePieces)) * (1 + R.waste / 100)), priceOf(d.board), 'boards');
  else {
    add('Decking', d.board, bp.name + ', grooved edge (field and treads)', Math.ceil(boardsFor(fieldPieces) * (1 + R.waste / 100)), priceOf(d.board), 'boards');
    if (edgePieces.length) add('Decking', d.board, bp.name + ', square edge (' + [fw ? 'frame' : '', breakers.length ? 'breaker' : '', fRows ? 'fascia' : '', stepBoards ? 'risers' : ''].filter(Boolean).join(', ') + ')', Math.ceil(boardsFor(edgePieces) * (1 + R.waste / 100)), priceOf(d.board), 'boards');
  }
  // fixings
  const fx = prod(bp.fix);
  if (fx && fx.perUse) { // hidden clips: charge only the clips this deck uses, at the box price per clip
    const clips = Math.ceil((bj + treadCross) * (bp.per || 1) * 1.05);
    add('Decking', bp.fix, 'CAMO Edge hidden clips with screws, ' + clips + ' used (charged per clip at the 450 box rate)', clips, priceOf(bp.fix) / fx.pack, 'clips');
    // square edge boards are face screwed: two screws at every joist they cross, fascia two every 400mm per row
    edgeScrews += (fw ? Math.ceil(framePerim / jGap) * 2 : 0) + breakers.reduce((s, b) => s + b.segs.reduce((t, q) => t + Math.ceil((q[1] - q[0]) / 400), 0), 0) * 2 + (fRows ? Math.ceil(exposedLen / 400) * 2 * fRows : 0);
    if (edgeScrews) add('Decking', 'capTor', prod('capTor').name, Math.ceil(edgeScrews * 1.05 / 100), priceOf('capTor'), 'packs');
  } else if (fx) {
    const crossings = bj + (fw ? Math.ceil(framePerim / R.joistSpacing) : 0) + breakers.reduce((s, b) => s + b.segs.reduce((t, q) => t + Math.ceil((q[1] - q[0]) / 400), 0), 0) + stepBoards * 3 + (fRows ? Math.ceil(exposedLen / 400) * fRows : 0);
    add('Decking', bp.fix, fx.name, Math.ceil(crossings * bp.per / fx.pack), priceOf(bp.fix), fx.unit);
  }
  // frame
  const jPieces = []; joists.forEach(j => j.segs.forEach(s => jPieces.push({len: s[1] - s[0], label: j.brk ? 'Joist each side of a breaker' : 'Joist'})));
  edges.forEach((e, i) => jPieces.push({len: e.len, label: 'Rim joist, side ' + (i + 1)})); // rim joists all round
  HE.forEach(e => jPieces.push({len: e.len, label: 'Trimmer round the cut-out'})); // and round every cut-out
  if (fw) HE.forEach(e => { if (Math.abs(e.a[0] - e.b[0]) < 1) jPieces.push({len: e.len, label: 'Double joist beside the cut-out'}); });
  if (fw) edges.forEach((e, i) => { if (Math.abs(e.a[0] - e.b[0]) < 1) jPieces.push({len: e.len, label: 'Double joist inside side ' + (i + 1)}); }); // doubled joists where the field boards stop
  addPieces('Frame', 'pine' + jSize, jPieces, 300, 'Joists');
  const bPieces = []; bearers.filter(b => !b.wall).forEach((b, bi) => b.segs.forEach(s => { for (let i = 0; i < ply; i++) bPieces.push({len: s[1] - s[0], label: 'Bearer B' + (bi + 1)}); }));
  addPieces('Frame', 'pine' + bSize, bPieces, 0, 'Bearers (' + (ply > 1 ? ply + ' boards each' : 'single') + ')');
  if (wallPieces.length) { addPieces('Frame', 'pine' + bSize, wallPieces, 0, 'Wall plate'); add('Frame', 'mungo135', prod('mungo135').name, mungos, priceOf('mungo135'), 'each'); }
  if (stringers.length) addPieces('Frame', 'pine190x45', stringers, 0, 'Stringers');
  const jLm = jPieces.reduce((s, p) => s + p.len, 0) / 1000;
  add('Frame', 'tripleGrip', prod('tripleGrip').name, Math.ceil(jb / 50), priceOf('tripleGrip'), 'boxes');
  add('Frame', 'tape', prod('tape').name, Math.ceil(jLm / 20), priceOf('tape'), 'rolls');
  // footings
  let stirrup = '';
  if (foot.length) {
    if (clear <= 500) {
      const sizes = Object.keys(prod('stirrupL').sizes).map(Number).sort((a, b) => a - b);
      const need = Math.max(0, clear) + 100, fit = sizes.filter(z => z >= need).slice(0, 2); // the cheaper of the two sizes that fit (the shop has 200mm under 150mm)
      const s = fit.length ? fit.reduce((a, z) => priceOf('stirrupL', z) < priceOf('stirrupL', a) ? z : a) : sizes[sizes.length - 1];
      stirrup = s + 'mm L stirrups';
      add('Footings', 'stirrupL', prod('stirrupL').name + ', ' + s + 'mm leg', foot.length, priceOf('stirrupL', s), 'each');
    } else {
      stirrup = '90 x 90 H4 posts';
      addPieces('Footings', 'postH4', foot.map(() => clear + 450), 0, 'Posts');
      add('Footings', 'bolts', prod('bolts').name, Math.ceil(foot.length * 2 / 50), priceOf('bolts'), 'boxes');
    }
    add('Footings', 'concrete', prod('concrete').name, foot.length * R.concreteBags, priceOf('concrete'), 'bags');
  }
  // fascia
  if (d.fascia && d.fascia !== 'none' && d.fascia !== 'edge' && prod(d.fascia)) addPieces('Fascia', d.fascia, exposed.map(e => e.len), 0);
  // oil
  if (d.oil && bp.timber) add('Finish', 'oil10', prod('oil10').name, Math.ceil(area * R.coats / R.oilCover / 10), priceOf('oil10'), 'tins');

  // ---- labour and extras, ex GST ----
  const LB = [];
  const lab = (name, qty, rate, unit) => { if (qty > 0 && rate) LB.push({name: name, qty: qty, rate: +rate, unit: unit, total: qty * rate}); };
  lab('Build deck: frame, footings and boards', Math.round(area * 10) / 10, area < (+RT.smallUnder || 20) ? (RT.buildM2Small || RT.buildM2) : RT.buildM2, 'm²');
  if (fw) lab('Picture frame border', Math.round(framePerim / 100) / 10, RT.frameLm, 'm');
  if (d.fascia && d.fascia !== 'none') lab('Fascia', Math.round(exposedLen / 100) / 10, RT.fasciaLm, 'm');
  lab('Steps', Math.round(stepLm * 10) / 10, RT.stepLm, 'm of tread');
  const BR = balRuns(d), balM = BR.picked ? Math.round(BR.total / 100) / 10 : +d.balustrade || 0;
  lab('Balustrade, supply and install', balM, RT.balustradeLm, 'm');
  if ((+d.height || 0) >= 1000 && !balM) warn.push('The deck is ' + mm(d.height) + 'mm high. Over 1m off the ground it needs a balustrade (1m high, gaps under 125mm) under the building code. Tick the sides under Steps, balustrade, demo.');
  lab('Demolition and removal', +d.demo || 0, RT.demoM2, 'm²');
  lab('Skip bin', +d.skips || 0, RT.skipBin, 'bins');
  // oiling a new deck is in the build rate per m² (decided 21 Dec 2026); only the oil itself is charged, in the materials
  d.extras.forEach(x => lab(x.desc || 'Extra', +x.qty || 0, +x.price || 0, ''));

  // ---- re-deck: new boards on the existing frame. Keep only the board materials, price the labour per m² ----
  if (d.kind === 'redeck') {
    const keep = L.filter(l => l.grp === 'Decking' || l.grp === 'Fascia' || l.grp === 'Finish'); L.length = 0; keep.forEach(l => L.push(l));
    LB.length = 0; cuts.length = 0;
    const kept = warn.filter(w => /board|breaker/i.test(w) && !/balustrade/i.test(w)); warn.length = 0; kept.forEach(w => warn.push(w));
    const A = Math.round(area * 10) / 10;
    lab('Supply and install ' + bp.name.replace(/, \d.*$/, '') + ' decking on the existing frame' + (fw ? ', picture frame' : '') + (d.fascia && d.fascia !== 'none' ? ' and fascia' : ''), A, RT.redeckM2, 'm²');
    lab('Steps, new treads', Math.round(stepLm * 10) / 10, RT.stepLm, 'm of tread');
    if (d.rdDemo !== false) lab('Remove and dispose of the old decking boards', A, RT.redeckDemoM2, 'm²');
    lab('Skip bin', +d.skips || 0, RT.skipBin, 'bins');
    if (d.oil && bp.timber) lab('Oiling', A, RT.oilM2, 'm²');
    d.extras.forEach(x => lab(x.desc || 'Extra', +x.qty || 0, +x.price || 0, ''));
  }
  // ---- deck restoration: replaces the build take-off and labour ----
  let restoInfo = null;
  if (d.kind === 'resto') {
    const rs = d.resto, coats = +rs.coats || R.coats, nSteps = +rs.steps || 0, rail = +rs.rail || 0, repl = +rs.replace || 0;
    L.length = 0; LB.length = 0; warn.length = 0;
    const oilArea = area + nSteps * 0.6 + rail * 0.25;
    const oilK = prod(rs.oil) ? rs.oil : 'oil10', litres = oilArea * coats / R.oilCover, tins = Math.ceil(litres / 10);
    if (!bp.timber) warn.push('These are composite boards. They aren\'t sanded or oiled, so a clean is usually all they need.');
    if (rs.wash) add('Restoration', 'ultraprep', prod('ultraprep').name, Math.ceil(oilArea / (R.cleanCover || 80)), priceOf('ultraprep'), 'tins');
    add('Restoration', oilK, prod(oilK).name, tins, priceOf(oilK), 'tins');
    if (repl > 0) {
      if (byLm) add('Restoration', d.board, 'Replacement boards: ' + bp.name, Math.ceil(repl * (1 + R.wasteLm / 100)), priceOf(d.board), 'lm');
      else add('Restoration', d.board, 'Replacement boards: ' + bp.name, Math.ceil(repl / bp.len), priceOf(d.board), 'boards');
    }
    const screws = (rs.rescrew ? area * (R.screwsM2 || 30) : 0) + repl * 1000 / R.joistSpacing * (bp.per || 2);
    const fx2 = prod(bp.fix); if (fx2 && screws > 0) add('Restoration', bp.fix, fx2.name, Math.ceil(screws / fx2.pack), priceOf(bp.fix), fx2.unit);
    const A = Math.round(area * 10) / 10;
    if (rs.wash) lab('Pressure wash and clean', A, RT.washM2, 'm²');
    if (rs.sand) { lab('Sand back to fresh timber (' + (rs.cond === 'heavy' ? 'heavy weathering' : 'light weathering') + ')', A, rs.cond === 'heavy' ? RT.sandHeavyM2 : RT.sandM2, 'm²'); lab('Sanding discs and consumables', A, RT.consumM2, 'm²'); }
    if (rs.punch) lab('Punch nails and fix loose boards', A, RT.punchM2, 'm²');
    if (rs.rescrew) lab('Re-screw the whole deck', A, RT.rescrewM2, 'm²');
    lab('Replace damaged boards', repl, RT.boardLm, 'm');
    lab('Oil, ' + coats + ' coat' + pl(coats), A, (+RT.oilM2 || 0) * coats / (R.coats || 2), 'm²');
    lab('Sand and oil steps', nSteps, RT.stepResto, 'steps');
    lab('Sand and oil handrail or balustrade', rail, RT.railLm, 'm');
    lab('Skip bin', +d.skips || 0, RT.skipBin, 'bins');
    d.extras.forEach(x => lab(x.desc || 'Extra', +x.qty || 0, +x.price || 0, ''));
    restoInfo = {coats: coats, oilName: prod(oilK).name.replace(/ \d+L$/, ''), litres: litres, tins: tins, steps: nSteps, rail: rail, replace: repl};
  }
  const matInc = L.reduce((s, l) => s + l.cost, 0), matEx = matInc / (1 + GST_RATE), matSell = matEx * (1 + (+RT.markup || 0) / 100);
  const labEx = LB.reduce((s, l) => s + l.total, 0), subEx = matSell + labEx, total = Math.round(subEx * (1 + GST_RATE));
  // drawing geometry back in real space
  const back = (a, b) => swap ? [b, a] : [a, b];
  const seg = (horizW, c, s) => horizW ? back(s[0], c).concat(back(s[1], c)) : back(c, s[0]).concat(back(c, s[1]));
  return {area: area, perim: perim, exposedLen: exposedLen, holes: HO, holeArea: holeArea, holePerim: holePerim, bp: bp, cover: cover, gap: gap, fit: BF, rows: rows, runs: runs, jSize: jSize, bSize: bSize, jGap: jGap, spanUsed: span,
    clear: clear, stirrup: stirrup, warn: warn, lines: L, labour: LB, matInc: matInc, matEx: matEx, matSell: matSell, labEx: labEx, subEx: subEx, total: total,
    boardLm: boardLm, resto: restoInfo, footCount: foot.length, bearerCount: bearers.filter(b => !b.wall).length, wallCount: bearers.filter(b => b.wall).length, mungos: mungos,
    bLines: bearers.map((b, i, all) => ({p: b.c - bb.y0, wall: !!b.wall, n: all.slice(0, i + 1).filter(x => !x.wall).length})), deckDepth: bb.h, span: span[1], maxOver: maxOver, bAuto: !Array.isArray(d.bearerPos), spanIssues: spanIssues, joistCount: joists.filter(j => !j.brk).length,
    balM: balM, bal: BR,     cuts: cuts, bLabel: bLabel, ply: ply, fRows: fRows, runLen: bb.w, longest: longest, brkAuto: brkAuto, breaks: breakers.map(b => b.p), boardW: bw, every: every,
    draw: {
      rows: (jcsAll => { const J = boardJoins(rows, jcsAll, jGap, byLm, (bp.len || 5.4) * 1000, (d.id || 'deck') + d.dir);
        return rows.map((r, i) => ({c: r.c, a: r.a, b: r.b, parts: r.parts.map(p => ({a: p.a, b: p.b, segs: andSegs(p.segs, r.segs)})), segs: r.segs, joins: J[i]})); })([...new Set([bb.x0, bb.x1].concat(joists.filter(j => !j.brk).map(j => j.c)).map(c => Math.round(c)))].sort((a, b) => a - b)),
      swap: swap, back: back, x0: bb.x0, y0: bb.y0, randomLen: byLm, timber: !!bp.timber,
      breakers: breakers.map(b => ({x: b.x, p: b.p, segs: b.segs})),
      joists: joists.map(j => j.segs.map(s => seg(false, j.c, s))).flat(), brkJoists: joists.filter(j => j.brk).map(j => j.segs.map(s => seg(false, j.c, s))).flat(),
      bearers: bearers.map((b, i, all) => ({n: all.slice(0, i + 1).filter(x => !x.wall).length, c: b.c, wall: b.wall, fix: b.fix, posts: b.posts.length, px: b.posts.slice(), each: b.each, lines: b.segs.map(s => seg(true, b.c, s))})),
      foot: foot.map(f => back(f[0], f[1])), bys: bys, x1: bb.x1, y1: bb.y1, wP: P,
      jcs: [...new Set([bb.x0, bb.x1].concat(joists.map(j => j.c)).map(c => Math.round(c)))].sort((a, b) => a - b)
    }};
}
const GST_RATE = 0.1;
function dzEdges(d){
  const P = d.pts, n = P.length;
  return P.map((a, i) => {
    const b = P[(i + 1) % n], len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    if (!inside(P, mx + nx * 5, my + ny * 5)) { nx = -nx; ny = -ny; }
    const out = [-nx, -ny];
    const side = out[1] > 0.7 ? 'Front' : out[1] < -0.7 ? 'Back' : out[0] > 0.7 ? 'Right' : out[0] < -0.7 ? 'Left' : 'Angled';
    return {i: i, a: a, b: b, len: len, inn: [nx, ny], out: out, house: d.house.indexOf(i) >= 0, label: side + ' side, ' + mm(len) + 'mm'};
  });
}
function stepPlaces(d){
  const E = dzEdges(d), open = E.filter(e => !e.house), R = rules();
  const longest = open.slice().sort((x, y) => y.len - x.len)[0];
  return d.steps.map(s => {
    let e = s.e != null && E[s.e] && !E[s.e].house ? E[s.e] : longest;
    if (!e) return null;
    const w = Math.min(+s.w || 0, e.len), k = Math.max(1, +s.n || 1); if (!w) return null;
    const u = [(e.b[0] - e.a[0]) / e.len, (e.b[1] - e.a[1]) / e.len], at = s.at != null && s.at !== '' && isFinite(+s.at) ? +s.at : null;
    const t0 = at == null ? (e.len - w) / 2 : Math.max(0, Math.min(e.len - w, at));
    const a = [e.a[0] + u[0] * t0, e.a[1] + u[1] * t0], b = [a[0] + u[0] * w, a[1] + u[1] * w];
    return {edge: e.i, a: a, b: b, out: e.out, n: k, going: R.going, w: w, t0: t0, t1: e.len - t0 - w, ea: e.a, eb: e.b, u: u, label: e.label, idx: d.steps.indexOf(s), centred: at == null};
  }).filter(Boolean);
}
function stepGeom(d, s){
  const R = rules(), h = Math.max(0, +d.height || 0), n = Math.max(1, +s.n || 1), w = +s.w || 0;
  const risers = n + 1, rise = h / risers, going = +R.going || 290, run = n * going;
  const cnt = Math.max(2, Math.ceil(w / 450) + 1), sLen = Math.round(Math.hypot(run, n * rise) + 300);
  const twoRG = 2 * rise + going, best = Math.max(1, Math.ceil(h / 190) - 1);
  const issues = [];
  if (rise > 190) issues.push('Each rise is ' + mm(rise) + 'mm, over the 190mm most. Use ' + best + ' step' + pl(best) + '.');
  if (rise < 115) issues.push('Each rise is ' + mm(rise) + 'mm, under the 115mm least. Use fewer steps.');
  if (going < 240 || going > 355) issues.push('The going of ' + mm(going) + 'mm is outside 240 to 355mm.');
  if (twoRG < 550 || twoRG > 700) issues.push('2 x rise + going is ' + mm(twoRG) + 'mm, outside 550 to 700mm.');
  return {h: h, n: n, w: w, risers: risers, rise: rise, going: going, run: run, stringers: cnt, sGap: (w - 45) / (cnt - 1), sLen: sLen, twoRG: twoRG, best: best, issues: issues};
}
function balRuns(d){
  const E = dzEdges(d), SP = stepPlaces(d), R = rules(), maxGap = +R.balPost || 1500, picked = Array.isArray(d.balSides) && d.balSides.length;
  let left = picked ? Infinity : (+d.balustrade || 0) * 1000; const runs = [];
  E.filter(e => !e.house && (!picked || d.balSides.indexOf(e.i) >= 0)).forEach(e => {
    if (left <= 0) return;
    const u = [(e.b[0] - e.a[0]) / e.len, (e.b[1] - e.a[1]) / e.len];
    const gaps = SP.filter(s => s.edge === e.i).map(s => { const t0 = (s.a[0] - e.a[0]) * u[0] + (s.a[1] - e.a[1]) * u[1]; return [t0, t0 + s.w]; });
    let spans = [[0, e.len]];
    gaps.forEach(gp => { spans = spans.flatMap(sp => sp[1] <= gp[0] || sp[0] >= gp[1] ? [sp] : [[sp[0], gp[0]], [gp[1], sp[1]]].filter(x => x[1] - x[0] > 200)); });
    spans.forEach(sp => {
      if (left <= 0) return;
      const t1 = Math.min(sp[1], sp[0] + left), len = t1 - sp[0]; left -= len; if (len < 100) return;
      const at = (tt, inset) => [e.a[0] + u[0] * tt + e.inn[0] * inset, e.a[1] + u[1] * tt + e.inn[1] * inset];
      const k = Math.max(1, Math.ceil((len - 100) / maxGap)), posts = [];
      for (let i = 0; i <= k; i++) posts.push(sp[0] + 50 + (len - 100) * i / k);
      runs.push({edge: e.i, t0: sp[0], t1: t1, len: len, u: u, inn: e.inn, out: e.out, a: at(sp[0], 50), b: at(t1, 50), posts: posts.map(tt => at(tt, 50)), ts: posts, gap: (len - 100) / k, at: at});
    });
  });
  const uniq = new Set(); runs.forEach(r => r.posts.forEach(p => uniq.add(Math.round(p[0] / 10) + ',' + Math.round(p[1] / 10))));
  return {runs: runs, total: runs.reduce((s, r) => s + r.len, 0), picked: !!picked, postCount: uniq.size};
}
window.DeckPrice = {PRODUCTS: PRODUCTS, calc: dzCalc, rates: DEFAULT_RATES};
})();
