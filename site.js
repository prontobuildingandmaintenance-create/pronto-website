(function(){
'use strict';
const S = window.SITE, DP = window.DeckPrice, $ = s => document.querySelector(s);

/* ---------- contact details ---------- */
const telHref = 'tel:' + S.phone.replace(/[^\d+]/g, '');
document.querySelectorAll('[data-phone]').forEach(e => { e.textContent = S.phone; });
['#callTop', '#callSide', '#callDone', '#callFoot'].forEach(id => { $(id).href = telHref; });
const igUrl = 'https://www.instagram.com/' + S.instagram + '/';
document.querySelectorAll('[data-ig]').forEach(e => { e.textContent = '@' + S.instagram; });
$('#igLink').href = igUrl; $('#igFoot').href = igUrl;
if (S.instagramPosts && S.instagramPosts.length) {
  $('#igPosts').innerHTML = S.instagramPosts.map(u => '<blockquote class="instagram-media" data-instgrm-permalink="' + encodeURI(u) + '" data-instgrm-version="14"><a href="' + encodeURI(u) + '">View this post on Instagram</a></blockquote>').join('');
  const sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.instagram.com/embed.js'; document.body.appendChild(sc);
}

/* ---------- calculator choices ---------- */
const BOARDS = [
  ['merbau140rl', 'Merbau', 'Rich red-brown hardwood'],
  ['jarrah135rl', 'Jarrah', 'Deep red WA hardwood'],
  ['spotgum135rl', 'Spotted Gum', 'Light to mid brown hardwood'],
  ['blackbutt136rl', 'Blackbutt', 'Pale golden hardwood'],
  ['evaInfinity', 'Eva-Last Infinity', 'Composite, no oiling needed'],
  ['evaPioneer', 'Eva-Last Pioneer', 'Composite, no oiling needed'],
  ['msElevate', 'MoistureShield Elevate', 'Composite, no oiling needed'],
  ['msMeridian', 'MoistureShield Meridian', 'Composite, wood-grain look'],
  ['msVision', 'MoistureShield Vision', 'Premium composite, no oiling'],
  ['trexSelect', 'Trex Select', 'Composite, no oiling needed'],
  ['trexTranscend', 'Trex Transcend', 'Premium composite, no oiling']
];
const HEIGHTS = [
  [250, 'Ground level', 'Under 400 mm'],
  [700, 'Raised', '400 mm to 1 m'],
  [1400, 'High', 'Over 1 m, includes a balustrade']
];
const FASCIA = 'edge'; // every deck gets square edge boards round the edge, to match; not asked
const opt = (name, v, t, s, checked, extra) => '<label class="opt"><input type="radio" name="' + name + '" value="' + v + '"' + (checked ? ' checked' : '') + '><b>' + (extra || '') + t + '</b><span>' + s + '</span></label>';

// price level of each board, worked out from the same engine on a 6 x 4 m deck
function deck(o){
  const L = o.L * 1000, W = o.W * 1000, p = DP.PRODUCTS[o.board];
  const sw = o.stepW === 'full' ? L : Math.min(+o.stepW, L);
  // same defaults as a new design in the quote board's deck designer
  return {pts: [[0, 0], [L, 0], [L, W], [0, W]], house: o.attached ? [0] : [], board: o.board, dir: 'h', frame: true, fascia: o.fascia, fasciaRows: 0, breaks: null,
    height: o.height, joist: '', bearer: '', bearerPly: '', wallPlate: true, bearerPos: null, steps: o.stepN ? [{w: sw, n: o.stepN}] : [],
    balustrade: 0, balSides: null, rdDemo: true, demo: o.demo ? o.L * o.W : 0, skips: o.demo ? (o.L * o.W > 30 ? 2 : 1) : 0, oil: !!p.timber, extras: [],
    optOil: false, optBal: false, optSteps: false, holes: [], kind: 'build'};
}
const ref = BOARDS.map(b => DP.calc(deck({L: 6, W: 4, board: b[0], fascia: 'none', height: 450, stepN: 0, stepW: 1800, attached: true})).total);
const lo = Math.min.apply(null, ref), hi = Math.max.apply(null, ref);
$('#boards').innerHTML = BOARDS.map((b, i) => {
  const lvl = 1 + Math.round((ref[i] - lo) / (hi - lo) * 2);
  return opt('board', b[0], b[1], b[2] + '<br><b style="display:inline;color:#1e6b47">' + '$$$'.slice(0, lvl) + '</b><span style="display:inline;color:#c3ccc6">' + '$$$'.slice(lvl) + '</span>', i === 0, '<i class="sw" style="background:' + DP.PRODUCTS[b[0]].col + '"></i>');
}).join('');
/* Timber or Composite first, then only those boards show. Picking the other kind moves to its first board. */
const kindOf = id => DP.PRODUCTS[id] && DP.PRODUCTS[id].timber ? 'timber' : 'composite';
const KINDS = [['timber', 'Timber', 'Natural hardwood, oiled'], ['composite', 'Composite', 'Low maintenance, no oiling']];
$('#bkinds').innerHTML = KINDS.map((k, i) => '<label class="opt"><input type="radio" name="bkind" value="' + k[0] + '"' + (i === 0 ? ' checked' : '') + '>' +
  '<span class="sws">' + BOARDS.filter(b => kindOf(b[0]) === k[0]).slice(0, 4).map(b => '<i style="background:' + DP.PRODUCTS[b[0]].col + '"></i>').join('') + '</span>' +
  '<b>' + k[1] + '</b><span>' + k[2] + '</span></label>').join('');
document.querySelectorAll('#boards input[name="board"]').forEach(r => { r.closest('.opt').dataset.kind = kindOf(r.value); });
function showKind(){ // match the Timber / Composite buttons to the board picked, and show only that kind's boards
  const b = radio('board'), k = kindOf(b), kr = document.querySelector('input[name="bkind"][value="' + k + '"]');
  if (kr) kr.checked = true;
  document.querySelectorAll('#boards .opt').forEach(o => { o.hidden = o.dataset.kind !== k; });
}
$('#bkinds').addEventListener('change', e => {
  const k = e.target.value; if (kindOf(radio('board')) === k) return;
  const first = document.querySelector('#boards .opt[data-kind="' + k + '"] input'); if (first) first.checked = true;
});
$('#heights').innerHTML = HEIGHTS.map((h, i) => opt('height', h[0], h[1], h[2], i === 0)).join('');

/* ---------- live price ---------- */
const money = n => '$' + Math.round(n).toLocaleString('en-AU');
const num = (id, min, max, def) => { const v = parseFloat($(id).value); return isFinite(v) ? Math.min(max, Math.max(min, v)) : def; };
const radio = n => (document.querySelector('input[name="' + n + '"]:checked') || {}).value;
let est = null;
var noteHook = null; // set once the follow-up code below is ready

function inputs(){
  return {L: num('#L', 1, 30, 6), W: num('#W', 1, 20, 4), attached: radio('attached') === '1', board: radio('board'), height: +radio('height'),
    stepN: +$('#stepN').value, stepW: $('#stepW').value, fascia: FASCIA, demo: $('#demo').checked};
}
// price one set of choices: the deck, its middle price and the range shown (real board counts for this size)
function priceFor(o){
  const d = deck(o), g0 = DP.calc(d);
  if (o.height > 1000) d.balustrade = Math.round(g0.exposedLen / 100) / 10; // over 1 m needs a balustrade on the open sides
  const g = o.height > 1000 ? DP.calc(d) : g0;
  const ex = Math.round(g.subEx); // all prices shown + GST
  return {d: d, total: ex, low: Math.floor(ex * (1 - S.rangeLow) / 100) * 100, high: Math.ceil(ex * (1 + S.rangeHigh) / 100) * 100};
}

/* ---------- links that open the calculator already set up ----------
   ?L=6&W=4&b=merbau140rl&h=450&s=2&sw=1800&f=boards&a=1&d=0, plus r=<lead id> on links sent from the quote board,
   so a booking from that link lands on the same lead card. */
const Q = new URLSearchParams(location.search);
let leadRef = (Q.get('r') || '').replace(/[^\w-]/g, '').slice(0, 60);
try { if (leadRef) sessionStorage.setItem('pronto.ref', leadRef); else leadRef = sessionStorage.getItem('pronto.ref') || ''; } catch (e) { /* storage blocked */ }
(function applyLink(){
  const setNum = (id, v, min, max) => { const n = parseFloat(v); if (isFinite(n)) $(id).value = Math.min(max, Math.max(min, Math.round(n * 10) / 10)); };
  const setRadio = (n, v) => { const el = v != null && document.querySelector('input[name="' + n + '"][value="' + CSS.escape(String(v)) + '"]'); if (el) el.checked = true; };
  const setSel = (id, v) => { if (v != null && Array.from($(id).options).some(x => x.value === v)) $(id).value = v; };
  if (Q.has('L')) setNum('#L', Q.get('L'), 1, 30);
  if (Q.has('W')) setNum('#W', Q.get('W'), 1, 20);
  setRadio('board', Q.get('b')); if (Q.has('h')) { const hv = +Q.get('h'); setRadio('height', hv <= 450 ? 250 : hv <= 1000 ? 700 : 1400); } setRadio('attached', Q.get('a'));
  setSel('#stepN', Q.get('s')); setSel('#stepW', Q.get('sw'));
  if (Q.get('d') === '1') $('#demo').checked = true;
  if (Q.get('r')) $('#welcome').hidden = false;
})();
function linkFor(o, withRef){
  const p = new URLSearchParams({L: o.L, W: o.W, b: o.board, h: o.height, s: o.stepN, sw: o.stepW, a: o.attached ? 1 : 0, d: o.demo ? 1 : 0});
  if (withRef && leadRef) p.set('r', leadRef);
  return location.origin + location.pathname + '?' + p.toString();
}

function update(){
  showKind();
  const o = inputs(), P = priceFor(o), d = P.d, low = P.low, high = P.high, g = {total: P.total};
  const b = BOARDS.find(x => x[0] === o.board), h = HEIGHTS.find(x => x[0] === o.height);
  const area = Math.round(o.L * o.W * 10) / 10;
  const summary = o.L + ' x ' + o.W + ' m ' + b[1] + ' deck (' + area + ' m²), ' + h[1].toLowerCase() + ', ' + (o.stepN ? o.stepN + (o.stepN === 8 ? '+' : '') + ' step' + (o.stepN > 1 ? 's' : '') : 'no steps') + (o.attached ? ', against the house' : ', freestanding') + (o.demo ? ', old deck removed' : '');
  est = {low: low, high: high, mid: g.total, summary: summary, inputs: o, balustrade: d.balustrade};
  $('#stepWBox').hidden = !o.stepN;
  $('#areaTxt').textContent = 'That\'s ' + area + ' m².';
  $('#priceTxt').innerHTML = money(low) + ' to ' + money(high) + ' <small class="gst">+ GST</small>';
  $('#barPrice').textContent = money(low) + ' – ' + money(high) + ' + GST';
  $('#summaryTxt').textContent = summary;
  $('#warnTxt').innerHTML = o.stepN === 8 ? '<div class="warn">Priced for 7 steps. We\'ll measure the exact number on site.</div>' : '';
  const inc = ['Supply and install (all prices + GST)', 'Treated pine frame on concrete footings', b[1] + ' boards with a picture frame border'];
  if (o.stepN) inc.push('Steps in matching boards');
  inc.push('Matching boards around the edge (fascia)');
  if (DP.PRODUCTS[o.board].timber) inc.push('Oiled finish, two coats');
  if (d.balustrade) inc.push('Balustrade on the open sides (' + d.balustrade + ' m)');
  if (o.demo) inc.push('Removing the old deck, with skip bin');
  $('#inclTxt').innerHTML = inc.map(t => '<li>' + t + '</li>').join('');
  $('#estBox').innerHTML = 'Your estimate: ' + money(low) + ' to ' + money(high) + ' + GST<small>' + summary + '. This is sent with your request.</small>';
  // every board at the same size, cheapest first
  const rows = BOARDS.map(x => { const p = priceFor(Object.assign({}, o, {board: x[0]})); return {b: x, p: p}; }).sort((a, z) => a.p.total - z.p.total);
  $('#cmpList').innerHTML = rows.map(r => '<button type="button" class="cmprow' + (r.b[0] === o.board ? ' on' : '') + '" data-board="' + r.b[0] + '" aria-pressed="' + (r.b[0] === o.board) + '">' +
    '<i class="sw" style="background:' + DP.PRODUCTS[r.b[0]].col + '"></i><div><b>' + r.b[1] + '</b><span>' + r.b[2] + (DP.PRODUCTS[r.b[0]].timber ? ', oiled' : '') + '</span></div>' +
    '<div class="rng">' + money(r.p.low) + ' to ' + money(r.p.high) + ' <span class="gst">+ GST</span><small>' + money(r.p.total / (o.L * o.W)) + ' per m² + GST approx.</small></div></button>').join('');
  $('#compareSub').textContent = 'Your ' + o.L + ' x ' + o.W + ' m deck at the same height and steps, cheapest first. Tap a board to switch to it.';
  try { history.replaceState(null, '', linkFor(o, false) + location.hash); } catch (e) { /* file:// or old browser */ }
  if (noteHook) { clearTimeout(update.t); update.t = setTimeout(noteHook, 1200); } // once they stop typing, so 1 on the way to 12 isn't recorded
}
$('#cmpList').addEventListener('click', e => {
  const b = e.target.closest('[data-board]'); if (!b) return;
  const r = document.querySelector('input[name="board"][value="' + b.dataset.board + '"]'); if (r) { r.checked = true; update(); }
  $('#calculator').scrollIntoView({behavior: 'smooth', block: 'start'});
});
$('#shareBtn').addEventListener('click', async () => {
  const url = linkFor(inputs(), false), btn = $('#shareBtn');
  if (navigator.share) { try { await navigator.share({title: 'My deck price', text: 'My deck estimate: ' + $('#priceTxt').textContent, url: url}); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); btn.textContent = 'Link copied. Paste it anywhere to come back to this price.'; }
  catch (e) { prompt('Copy this link to come back to this price:', url); }
  setTimeout(() => { btn.textContent = 'Save or share this price'; }, 4000);
});
$('#calcForm').addEventListener('input', update);
$('#calcForm').addEventListener('change', update);
document.querySelectorAll('[data-step]').forEach(btn => btn.addEventListener('click', () => {
  const inp = $('#' + btn.dataset.step), v = (parseFloat(inp.value) || 0) + parseFloat(btn.dataset.d);
  inp.value = Math.min(+inp.max, Math.max(+inp.min, Math.round(v * 10) / 10)); update();
}));
update();

/* ---------- following up a price link ----------
   Someone who opened the calculator from a price link Pronto sent (r=<lead id>) is already a lead. What they price,
   and anything they type in the booking form, goes back to their card in the quote board even if they never press Book:
   after they stop for a while, and when they leave the page. One email per visit. Links opened from the board with
   &preview=1 ("See what they see") send nothing. */
const tracking = !!leadRef && !Q.has('preview'), visitId = uuid(), looked = [], touched = {};
let dirty = false, idleT = 0, emailed = false, booked = false, sends = 0;
function noteLook(){
  if (!tracking || !est) return;
  const o = est.inputs, b = BOARDS.find(x => x[0] === o.board), key = est.summary;
  const i = looked.findIndex(x => x.summary === key); if (i >= 0) looked.splice(i, 1);
  looked.push({summary: key, board: b ? b[1] : o.board, low: est.low, high: est.high}); if (looked.length > 12) looked.shift();
  if (looked.length > 1 || Object.keys(touched).length) changed();
}
function changed(){ if (!tracking || booked) return; dirty = true; clearTimeout(idleT); idleT = setTimeout(() => sendLook(false), 45000); }
function formSoFar(){ // only what they actually filled in or changed, not the boxes that start ticked
  const F = $('#leadForm').elements, v = n => F[n] && F[n].value ? String(F[n].value).trim() : '', all = n => Array.from(document.querySelectorAll('#leadForm input[name="' + n + '"]:checked')).map(x => x.value);
  const out = {};
  ['name', 'phone', 'email', 'suburb', 'notes', 'heard'].forEach(k => { if (touched[k] && v(k)) out[k] = v(k).slice(0, 2000); });
  if (touched.project) out.project = radio('project') || ''; if (touched.timing) out.timing = radio('timing') || '';
  if (touched.matters) out.matters = all('matters'); if (touched.visit) out.visit = all('visit'); if (touched.samples) out.samples = F.samples.checked;
  return out;
}
function sendLook(leaving){
  if (!tracking || booked || !dirty || !est || sends >= 20) return;
  dirty = false; clearTimeout(idleT); sends++;
  const form = formSoFar(), payload = {kind: 'calc', ref: leadRef, visit: visitId, sent: new Date().toISOString(), page: location.href.split('#')[0],
    estimate: {gst: 'ex', low: est.low, high: est.high, mid: est.mid, summary: est.summary, inputs: est.inputs, balustrade: est.balustrade}, looked: looked.slice(), form: form};
  try { fetch(S.supabaseUrl + '/rest/v1/web_leads', {method: 'POST', keepalive: true, headers: sbHeaders({'Content-Type': 'application/json', Prefer: 'return=minimal'}), body: JSON.stringify({id: uuid(), payload: payload, photos: []})}).catch(e => console.warn('calc', e)); } catch (e) { console.warn('calc', e); }
  if (S.web3formsKey && !emailed) {
    emailed = true;
    const who = form.name || 'Your price link';
    try { fetch('https://api.web3forms.com/submit', {method: 'POST', keepalive: true, headers: {'Content-Type': 'application/json', Accept: 'application/json'},
      body: JSON.stringify({access_key: S.web3formsKey, subject: 'Price calculator used: ' + who + ', ' + money(est.low) + ' to ' + money(est.high) + ' + GST', from_name: 'Pronto website', botcheck: '',
        'What happened': 'Someone you sent a price link to has been on the calculator but hasn\'t booked yet. It\'s on their card in your quote board.',
        'Last priced': est.summary + ': ' + money(est.low) + ' to ' + money(est.high) + ' + GST',
        'Also looked at': looked.slice(0, -1).reverse().map(x => x.summary + ' (' + money(x.low) + ' to ' + money(x.high) + ')').join('; ') || '-',
        'Their notes so far': form.notes || '-', 'When to build': form.timing || '-', 'What matters most': (form.matters || []).join(', ') || '-',
        Name: form.name || '-', Mobile: form.phone || '-', Email: form.email || '-', Suburb: form.suburb || '-'})}).catch(e => console.warn('calc email', e)); } catch (e) { console.warn('calc email', e); }
  }
}
if (tracking) {
  const lf = $('#leadForm');
  ['input', 'change'].forEach(ev => lf.addEventListener(ev, e => { const n = e.target && e.target.name; if (n && n !== 'website' && n !== 'photos') { touched[n] = 1; changed(); } }));
  noteHook = noteLook; noteLook();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sendLook(true); });
  window.addEventListener('pagehide', () => sendLook(true));
  changed(); // opening the link counts: send what they first see if they stay a while
}

/* ---------- photos ---------- */
const photoInput = $('#photos');
photoInput.addEventListener('change', () => {
  const n = photoInput.files.length;
  $('#fileTxt').textContent = n ? (n > 6 ? 'Only the first 6 photos will be sent.' : n + ' photo' + (n > 1 ? 's' : '') + ' ready to send.') : 'Photos help us plan the visit, but they\'re not needed.';
});
// shrink big phone photos before upload; anything the browser can't read (e.g. HEIC) is sent as it is
async function shrink(file){
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return {blob: file, type: file.type || 'image/jpeg', ext: (file.name.split('.').pop() || 'jpg').toLowerCase()};
  try {
    const bmp = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.82));
    if (blob) return {blob: blob, type: 'image/jpeg', ext: 'jpg'};
  } catch (e) { /* fall through */ }
  return {blob: file, type: file.type, ext: 'jpg'};
}
function uuid(){
  if (crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = crypto.getRandomValues(new Uint8Array(1))[0] % 16; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
}
const sbHeaders = extra => Object.assign({apikey: S.supabaseKey, Authorization: 'Bearer ' + S.supabaseKey}, extra || {});

/* ---------- send the lead ---------- */
const form = $('#leadForm'), err = $('#formErr'), sendBtn = $('#sendBtn');
function fail(msg){ err.innerHTML = msg; err.hidden = false; }
form.addEventListener('submit', async e => {
  e.preventDefault(); err.hidden = true;
  const F = form.elements, v = n => (F[n].value || '').trim(), all = n => Array.from(form.querySelectorAll('input[name="' + n + '"]:checked')).map(x => x.value);
  if (!v('name') || !v('phone') || !v('email') || !v('suburb')) { fail('Please fill in your name, mobile, email and suburb.'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) { fail('Please check your email address.'); return; }
  if (v('phone').replace(/\D/g, '').length < 8) { fail('Please check your mobile number.'); return; }
  sendBtn.disabled = true; sendBtn.textContent = 'Sending...';
  if (v('website')) { done(); return; } // spam bot filled the hidden box
  const id = uuid(), photos = [];
  const files = Array.from(photoInput.files).slice(0, 6);
  for (let i = 0; i < files.length; i++) {
    sendBtn.textContent = 'Sending photo ' + (i + 1) + ' of ' + files.length + '...';
    try {
      const p = await shrink(files[i]), path = id + '/' + (i + 1) + '.' + p.ext.replace(/[^a-z0-9]/g, '');
      const r = await fetch(S.supabaseUrl + '/storage/v1/object/lead-photos/' + path, {method: 'POST', headers: sbHeaders({'Content-Type': p.type}), body: p.blob});
      if (r.ok) photos.push(path);
    } catch (ex) { console.warn('photo', ex); }
  }
  sendBtn.textContent = 'Sending...';
  const lead = {name: v('name'), phone: v('phone'), email: v('email'), suburb: v('suburb'), project: radio('project') || '', timing: radio('timing') || '',
    matters: all('matters'), visit: all('visit'), samples: F.samples.checked, notes: v('notes'), heard: v('heard'),
    estimate: {gst: 'ex', low: est.low, high: est.high, mid: est.mid, summary: est.summary, inputs: est.inputs, balustrade: est.balustrade},
    ref: leadRef, page: location.href.split('#')[0], sent: new Date().toISOString()};
  let toBoard = false, toEmail = false;
  try {
    const r = await fetch(S.supabaseUrl + '/rest/v1/web_leads', {method: 'POST', headers: sbHeaders({'Content-Type': 'application/json', Prefer: 'return=minimal'}), body: JSON.stringify({id: id, payload: lead, photos: photos})});
    toBoard = r.ok;
  } catch (ex) { console.warn('board', ex); }
  if (S.web3formsKey) {
    try {
      const r = await fetch('https://api.web3forms.com/submit', {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({access_key: S.web3formsKey, subject: 'New deck consultation request: ' + lead.name + ', ' + lead.suburb, from_name: 'Pronto website', replyto: lead.email, botcheck: '',
          Name: lead.name, Mobile: lead.phone, Email: lead.email, Suburb: lead.suburb,
          Estimate: money(est.low) + ' to ' + money(est.high) + ' + GST', Deck: est.summary,
          Project: lead.project, 'When to build': lead.timing, 'What matters most': lead.matters.join(', ') || '-', 'Best time for a visit': lead.visit.join(', ') || '-',
          'Bring samples': lead.samples ? 'Yes' : 'No', Photos: photos.length ? photos.length + ' photo(s), open the lead in your quote board to see them' : 'None',
          Notes: lead.notes || '-', 'Heard about us': lead.heard || '-',
          'Came from': leadRef ? 'The price link you texted them. It joins their existing card in your quote board.' : 'Your website'})});
      const j = await r.json().catch(() => ({}));
      toEmail = r.ok && j.success !== false;
    } catch (ex) { console.warn('email', ex); }
  }
  if (toBoard || toEmail) done();
  else { sendBtn.disabled = false; sendBtn.textContent = 'Book my free consultation'; fail('Sorry, that didn\'t send. Please try again, or call us on <a href="' + telHref + '">' + S.phone + '</a>.'); }
});
function done(){
  booked = true; clearTimeout(idleT); // the booking itself carries everything
  $('#formArea').hidden = true; $('#doneArea').hidden = false;
  $('#book').scrollIntoView({behavior: 'smooth', block: 'start'});
}
})();
