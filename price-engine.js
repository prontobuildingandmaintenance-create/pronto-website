/* Deck price engine, copied from the quote board's deck designer (index.html in the quote-board repo).
   Keep in step with it when prices or rates change there. Prices: Decking Perth online store, GST inclusive. */
(function(){'use strict';
const PRODUCTS = {
  // decking boards: w/t in mm, len in m (absent = sold per lineal metre), gap in mm, fix = fixing product, per = fixings per joist crossing
  merbau140rl:   {cat:'board', name:'Merbau 140 x 19 random length, raw', w:140, t:19, price:10.99, unit:'lm', gap:5, fix:'screwSS65', per:2, timber:1, col:'#9a4f2c'},
  merbau140rlo:  {cat:'board', name:'Merbau 140 x 19 random length, pre-oiled', w:140, t:19, price:13.49, unit:'lm', gap:5, fix:'screwSS65', per:2, timber:1, col:'#8a3f22'},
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
  evaInfinity:   {cat:'board', name:'Eva-Last Infinity IS 135 x 25, 5.4m', w:135, t:25, len:5.4, price:88.79, gap:6, fix:'camoClips', per:1, col:'#7f7a74'},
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
  bolts:        {cat:'fix', name:'M10 x 100 cup head bolts, box of 50', price:25.99, unit:'box', pack:50},
  tripleGrip:   {cat:'fix', name:'Pryda triple grips galv, box of 50', price:46.69, unit:'box', pack:50},
  tape:         {cat:'fix', name:'Vapourseal joist tape 50mm x 20m', price:35.29, unit:'roll', pack:20},
  screwSS65:    {cat:'fix', name:'Decking screws 10g 65mm 304SS, box of 1000', price:170.49, unit:'box', pack:1000},
  camoClips:    {cat:'fix', name:'CAMO hidden clips, box of 450', price:439.99, unit:'box', pack:450},
  // fascia
  fasciaMerbau188: {cat:'fascia', name:'Merbau fascia 188 x 30', lengths:{3.0:161.66, 3.6:194.00, 4.2:226.33, 4.8:258.66, 5.4:291.00, 6.0:323.33}},
  fasciaPine188:   {cat:'fascia', name:'Primed pine fascia 188 x 30', lengths:{3.6:90.79, 4.2:105.99, 4.8:121.09, 5.4:136.19, 6.0:151.39, 7.2:181.59}},
  fasciaEva150:    {cat:'fascia', name:'Eva-Last Infinity fascia 150 x 12', lengths:{4.8:83.99}},
  // finishing
  oil10:        {cat:'other', name:'Intergrain Ultradeck timber oil 10L', price:342.99, unit:'tin'}
};
const FASCIAS = [['none','No fascia'],['boards','Decking boards (2 rows)'],['fasciaMerbau188','Merbau fascia 188 x 30'],['fasciaPine188','Primed pine fascia 188 x 30'],['fasciaEva150','Eva-Last fascia 150 x 12']];
// Hyne T3 Green+ MGP10 deck joist table, maximum span in mm at 450 centres: [single span, continuous span]
const JOIST_SPANS = {'90x35':[900,1500], '90x45':[1400,1800], '140x45':[2600,3000], '190x45':[3600,4100]};
const DEFAULT_RULES = {joistSpacing:400, joistSize:'90x45', bearerSize:'90x45', postSpacing:1200, bearerInset:150, waste:5, wasteLm:10, concreteBags:2, rise:175, going:290, oilCover:12, coats:2};
const DEFAULT_RATES = {markup:20, buildM2:150, frameLm:25, fasciaLm:30, stepLm:180, balustradeLm:380, demoM2:45, skipBin:450, oilM2:25};
const RULE_TEXT = {joistSpacing:'Joist spacing (mm)', joistSize:'Joist size', bearerSize:'Bearer size', postSpacing:'Footing spacing along a bearer (mm)', bearerInset:'Joist overhang past the end bearer (mm)',
  waste:'Waste on boards sold by length (%)', wasteLm:'Waste on random length boards (%)', concreteBags:'Concrete bags per footing', rise:'Step rise (mm)', going:'Step going (mm)', oilCover:'Oil coverage (m² per litre per coat)', coats:'Coats of oil'};
const RATE_TEXT = {markup:'Markup on materials (%)', buildM2:'Build labour per m²', frameLm:'Picture frame labour per metre', fasciaLm:'Fascia labour per metre', stepLm:'Steps labour per metre of tread',
  balustradeLm:'Balustrade per metre (supply and install)', demoM2:'Demolition per m²', skipBin:'Skip bin, each', oilM2:'Oiling labour per m²'};
function rules(){ return DEFAULT_RULES; }
function rates(){ return DEFAULT_RATES; }
function prod(k){ return PRODUCTS[k]; }
function priceOf(k, size){ const p = PRODUCTS[k], multi = p.lengths || p.sizes; if (size == null) return p.price; const z = Object.keys(multi).find(x => +x === +size); return z == null ? 0 : multi[z]; }
function mm(n){ return Math.round(n).toLocaleString('en-AU'); }
function bbox(P){
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const b = {x0: Math.min.apply(null, xs), y0: Math.min.apply(null, ys), x1: Math.max.apply(null, xs), y1: Math.max.apply(null, ys)};
  b.w = b.x1 - b.x0; b.h = b.y1 - b.y0; return b;
}
function polyArea(P){ let a = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; }); return a / 2; }
function inside(P, x, y){
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const a = P[i], b = P[j];
    if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
// where a line crosses the deck: horiz = the line y = c, otherwise x = c. Returns [from, to] pieces along the line
function cutAt(P, horiz, c){
  const xs = [];
  P.forEach((p, i) => {
    const q = P[(i + 1) % P.length];
    const pa = horiz ? p[1] : p[0], qa = horiz ? q[1] : q[0], pb = horiz ? p[0] : p[1], qb = horiz ? q[0] : q[1];
    if ((pa <= c && qa > c) || (qa <= c && pa > c)) xs.push(pb + (c - pa) / (qa - pa) * (qb - pb));
  });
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
  P.forEach(p => { const a = horiz ? p[1] : p[0]; if (a > c - r && a < c + r) at.push(a - 0.5, a + 0.5); });
  at.forEach(y => { S = andSegs(S, cutAt(P, horiz, y)); });
  return S.map(s => [s[0] + r, s[1] - r]).filter(s => s[1] - s[0] > 1);
}
// cut a list of pieces (mm) from stock lengths (mm), reusing offcuts. lap = overlap where a piece is longer than any stock
function packPieces(pieces, stock, lap){
  stock = stock.slice().sort((a, b) => a - b);
  const max = stock[stock.length - 1], list = [], out = {}, offcuts = [];
  pieces.forEach(p => { p = Math.round(p); while (p > max) { list.push(max); p -= max - (lap || 0); } if (p > 20) list.push(p); });
  list.sort((a, b) => b - a).forEach(p => {
    let best = -1;
    offcuts.forEach((o, i) => { if (o >= p && (best < 0 || o < offcuts[best])) best = i; });
    if (best >= 0) { offcuts[best] -= p + 5; return; }
    const L = stock.find(s => s >= p) || max;
    out[L] = (out[L] || 0) + 1;
    if (L - p - 5 >= 300) offcuts.push(L - p - 5);
  });
  return out;
}

/* the whole take-off: geometry, quantities and prices for one design */
function dzCalc(d){
  const R = rules(), RT = rates(), swap = d.dir === 'v';
  const toP = p => swap ? [p[1], p[0]] : [p[0], p[1]];
  const P = d.pts.map(toP), n = P.length, bb = bbox(P);
  const bp = prod(d.board) || prod('merbau140rl'), byLm = bp.unit === 'lm';
  const gap = bp.gap, cover = bp.w + gap;
  const edges = P.map((p, i) => { const q = P[(i + 1) % n]; return {i: i, a: p, b: q, len: Math.hypot(q[0] - p[0], q[1] - p[1]), house: d.house.indexOf(i) >= 0}; });
  const perim = edges.reduce((s, e) => s + e.len, 0), exposed = edges.filter(e => !e.house), exposedLen = exposed.reduce((s, e) => s + e.len, 0);
  const area = Math.abs(polyArea(P)) / 1e6;
  const warn = [];
  // board rows run along x (in working space)
  const fw = d.frame ? cover : 0, rows = [];
  for (let i = 0; bb.y0 + i * cover < bb.y1; i++) {
    const c = bb.y0 + (i + 0.5) * cover;
    const segs = fw ? erodedCut(P, true, c, fw) : cutAt(P, true, Math.min(c, bb.y1 - 1));
    if (segs.length) rows.push({c: c, segs: segs});
  }
  const runs = []; rows.forEach(r => r.segs.forEach(s => runs.push(s[1] - s[0])));
  // joists run across the boards
  const jSize = d.joist || R.joistSize, bSize = d.bearer || R.bearerSize;
  const jDepth = +jSize.split('x')[0], bDepth = +bSize.split('x')[0];
  const nJ = Math.max(1, Math.ceil(bb.w / R.joistSpacing)), jGap = bb.w / nJ, joists = [];
  for (let i = 1; i < nJ; i++) { const c = bb.x0 + i * jGap; const segs = cutAt(P, false, c); if (segs.length) joists.push({c: c, segs: segs}); }
  // bearers run with the boards, under every edge the joists end on, close enough together for the joist span table
  const span = JOIST_SPANS[jSize] || JOIST_SPANS['90x45'], inset = R.bearerInset, cands = [];
  edges.forEach(e => { if (Math.abs(e.a[1] - e.b[1]) < 1 && e.len > 1) { const mx = (e.a[0] + e.b[0]) / 2, y = e.a[1]; cands.push(inside(P, mx, y + 1) ? y + inset : y - inset); } });
  if (!cands.length) cands.push(bb.y0 + inset, bb.y1 - inset);
  cands.sort((a, b) => a - b);
  const ys = []; cands.forEach(y => { if (!ys.length || y - ys[ys.length - 1] > 150) ys.push(y); });
  const fill = lim => { const out = []; ys.forEach((y, i) => { if (i) { const g = y - ys[i - 1], k = Math.ceil(g / lim); for (let j = 1; j < k; j++) out.push(ys[i - 1] + g * j / k); } out.push(y); }); return out; };
  let bys = fill(span[1]);
  if (bys.length === 2 && bys[1] - bys[0] > span[0]) bys = [bys[0], (bys[0] + bys[1]) / 2, bys[1]];
  const bearers = [], foot = [];
  bys.forEach(y => {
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
  let bj = 0; runs.forEach(r => { bj += Math.floor(r / jGap) + 1; }); if (fw) bj += Math.ceil(perim / R.joistSpacing);
  // height: bearers sit on stirrups or posts under the joists
  const clear = d.height - bp.t - jDepth - bDepth;
  if (clear < 0) warn.push('Too low for bearers under joists (needs ' + mm(bp.t + jDepth + bDepth) + 'mm). Hang the joists off the bearers or use a low profile frame, and adjust the take-off.');

  // ---- materials ----
  const L = [];
  const add = (grp, k, name, qty, each, unit) => { if (qty > 0) L.push({grp: grp, k: k, name: name, qty: qty, each: each, unit: unit || '', cost: qty * each}); };
  const addPieces = (grp, k, pieces, lap, role) => {
    const p = prod(k), lens = Object.keys(p.lengths).map(Number);
    const out = packPieces(pieces, lens.map(x => Math.round(x * 1000)), lap);
    Object.keys(out).sort((a, b) => a - b).forEach(mmL => { const len = (+mmL / 1000).toFixed(1); add(grp, k, (role ? role + ': ' : '') + p.name + ', ' + len + 'm', out[mmL], priceOf(k, len), 'lengths'); });
  };
  // boards: field, frame, steps, board fascia
  const boardPieces = runs.slice();
  if (fw) edges.forEach(e => boardPieces.push(e.len));
  let stepBoards = 0, stepLm = 0; const stringers = [];
  d.steps.forEach(s => {
    const w = +s.w || 0, k = Math.max(1, +s.n || 1); if (!w) return;
    for (let i = 0; i < k * 3; i++) boardPieces.push(w); // two boards per tread and one on the riser
    stepBoards += k * 3; stepLm += w * k / 1000;
    const len = Math.hypot(k * R.rise, k * R.going) + 300, cnt = Math.ceil(w / 450) + 1;
    for (let i = 0; i < cnt; i++) stringers.push(len);
  });
  if (d.fascia === 'boards') exposed.forEach(e => { boardPieces.push(e.len, e.len); });
  const boardLm = boardPieces.reduce((s, p) => s + p, 0) / 1000;
  if (byLm) add('Decking', d.board, bp.name, Math.ceil(boardLm * (1 + R.wasteLm / 100)), priceOf(d.board), 'lm');
  else {
    const cnt = packPieces(boardPieces, [bp.len * 1000], 0)[Math.round(bp.len * 1000)] || 0;
    add('Decking', d.board, bp.name, Math.ceil(cnt * (1 + R.waste / 100)), priceOf(d.board), 'boards');
  }
  const fx = prod(bp.fix); if (fx) add('Decking', bp.fix, fx.name, Math.ceil((bj + stepBoards * 3) * bp.per / fx.pack), priceOf(bp.fix), fx.unit);
  // frame
  const jPieces = []; joists.forEach(j => j.segs.forEach(s => jPieces.push(s[1] - s[0])));
  edges.forEach(e => jPieces.push(e.len)); // rim joists all round
  if (fw) edges.forEach(e => { if (Math.abs(e.a[0] - e.b[0]) < 1) jPieces.push(e.len); }); // doubled joists where the field boards stop
  addPieces('Frame', 'pine' + jSize, jPieces, 300, 'Joists');
  const bPieces = []; bearers.forEach(b => b.segs.forEach(s => bPieces.push(s[1] - s[0])));
  addPieces('Frame', 'pine' + bSize, bPieces, 0, 'Bearers');
  if (stringers.length) addPieces('Frame', 'pine190x45', stringers, 0, 'Stringers');
  const jLm = jPieces.reduce((s, p) => s + p, 0) / 1000;
  add('Frame', 'tripleGrip', prod('tripleGrip').name, Math.ceil(jb / 50), priceOf('tripleGrip'), 'boxes');
  add('Frame', 'tape', prod('tape').name, Math.ceil(jLm / 20), priceOf('tape'), 'rolls');
  // footings
  let stirrup = '';
  if (foot.length) {
    if (clear <= 500) {
      const sizes = Object.keys(prod('stirrupL').sizes).map(Number).sort((a, b) => a - b);
      const s = sizes.find(z => z >= Math.max(0, clear) + 100) || sizes[sizes.length - 1];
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
  if (d.fascia && d.fascia !== 'none' && d.fascia !== 'boards' && prod(d.fascia)) addPieces('Fascia', d.fascia, exposed.map(e => e.len), 0);
  // oil
  if (d.oil && bp.timber) add('Finish', 'oil10', prod('oil10').name, Math.ceil(area * R.coats / R.oilCover / 10), priceOf('oil10'), 'tins');

  // ---- labour and extras, ex GST ----
  const LB = [];
  const lab = (name, qty, rate, unit) => { if (qty > 0 && rate) LB.push({name: name, qty: qty, rate: +rate, unit: unit, total: qty * rate}); };
  lab('Build deck: frame, footings and boards', Math.round(area * 10) / 10, RT.buildM2, 'm²');
  if (fw) lab('Picture frame border', Math.round(perim / 100) / 10, RT.frameLm, 'm');
  if (d.fascia && d.fascia !== 'none') lab('Fascia', Math.round(exposedLen / 100) / 10, RT.fasciaLm, 'm');
  lab('Steps', Math.round(stepLm * 10) / 10, RT.stepLm, 'm of tread');
  lab('Balustrade, supply and install', +d.balustrade || 0, RT.balustradeLm, 'm');
  lab('Demolition and removal', +d.demo || 0, RT.demoM2, 'm²');
  lab('Skip bin', +d.skips || 0, RT.skipBin, 'bins');
  if (d.oil && bp.timber) lab('Oiling', Math.round(area * 10) / 10, RT.oilM2, 'm²');
  d.extras.forEach(x => lab(x.desc || 'Extra', +x.qty || 0, +x.price || 0, ''));

  const matInc = L.reduce((s, l) => s + l.cost, 0), matEx = matInc / (1 + GST_RATE), matSell = matEx * (1 + (+RT.markup || 0) / 100);
  const labEx = LB.reduce((s, l) => s + l.total, 0), subEx = matSell + labEx, total = Math.round(subEx * (1 + GST_RATE));
  // drawing geometry back in real space
  const back = (a, b) => swap ? [b, a] : [a, b];
  const seg = (horizW, c, s) => horizW ? back(s[0], c).concat(back(s[1], c)) : back(c, s[0]).concat(back(c, s[1]));
  return {area: area, perim: perim, exposedLen: exposedLen, bp: bp, cover: cover, gap: gap, rows: rows, runs: runs, jSize: jSize, bSize: bSize, jGap: jGap, spanUsed: span,
    clear: clear, stirrup: stirrup, warn: warn, lines: L, labour: LB, matInc: matInc, matEx: matEx, matSell: matSell, labEx: labEx, subEx: subEx, total: total,
    boardLm: boardLm, footCount: foot.length, bearerCount: bearers.length, joistCount: joists.length,
    draw: {
      rows: rows.map(r => ({c: r.c, segs: r.segs})), swap: swap, back: back,
      joists: joists.map(j => j.segs.map(s => seg(false, j.c, s))).flat(),
      bearers: bearers.map(b => ({c: b.c, posts: b.posts.length, each: b.each, lines: b.segs.map(s => seg(true, b.c, s))})),
      foot: foot.map(f => back(f[0], f[1])), bys: bys
    }};
}
const GST_RATE = 0.1;
window.DeckPrice = {PRODUCTS: PRODUCTS, calc: dzCalc};
})();
