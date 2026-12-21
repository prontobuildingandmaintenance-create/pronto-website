/* The client's online quote: pick the decking boards, see the price, accept.
   The quote is read with the secret id in the link (?q=...). Nothing else in the database can be read from here. */
(function(){
'use strict';
const S = window.SITE || {}, app = document.getElementById('app');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const cash = n => '$' + Math.round(+n || 0).toLocaleString('en-AU');
const day = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString('en-AU', {day: 'numeric', month: 'long', year: 'numeric'}); };
const id = new URLSearchParams(location.search).get('q') || '';
const rpc = (fn, body) => fetch(S.supabaseUrl + '/rest/v1/rpc/' + fn, {method: 'POST', cache: 'no-store',
  headers: {apikey: S.supabaseKey, Authorization: 'Bearer ' + S.supabaseKey, 'Content-Type': 'application/json'}, body: JSON.stringify(body)})
  .then(r => r.ok ? r.json() : Promise.reject(new Error('Error ' + r.status)));
const phone = S.phone || '', tel = 'tel:' + phone.replace(/\s+/g, '');
if (phone) { const c = document.getElementById('callTop'); c.href = tel; c.textContent = 'Call ' + phone; c.hidden = false; }
const contact = () => phone ? 'call us on <a href="' + tel + '">' + esc(phone) + '</a>' : 'get in touch with us';

function message(title, body){ app.innerHTML = '<div class="center"><h1>' + esc(title) + '</h1><p class="sub">' + body + '</p></div>'; }

if (!/^[0-9a-f-]{36}$/i.test(id)) message('Quote not found', 'This link looks incomplete. Please check the link you were sent, or ' + contact() + '.');
else rpc('get_shared_quote', {q: id}).then(res => {
  if (!res) return message('Quote not found', 'This link looks incomplete or the quote was removed. Please ' + contact() + '.');
  if (res.expired) return message('This quote has expired', 'Timber prices change, so our online quotes last 30 days. Please ' + contact() + ' and we\'ll send you an updated one.');
  show(res);
}).catch(e => { console.warn(e); message('Something went wrong', 'We couldn\'t load your quote just now. Please try again in a minute, or ' + contact() + '.'); });

function show(res){
  const D = res.data, O = D.options || [], g = +D.gst || 0.1, accepted = res.choice && res.accepted_at;
  // an option is one board on one framework ("board|framework"); older quotes have boards only
  const bOf = o => o.board || o.id, fOf = o => o.frame || '';
  const BD = O.filter((o, i) => O.findIndex(x => bOf(x) === bOf(o)) === i), FR = O.filter((o, i) => fOf(o) && O.findIndex(x => fOf(x) === fOf(o)) === i);
  const start = accepted ? (O.find(o => o.id === res.choice.option) || O[0]) : O[0];
  let pickB = start && bOf(start), pickF = start ? fOf(start) : '', chosen = accepted ? (res.choice.extras || []).slice() : [];
  const xOf = o => (o.extras || []).filter(e => chosen.indexOf(e.key) >= 0);
  const priceOf = o => { const ex = o.ex + xOf(o).reduce((s, e) => s + e.ex, 0), inc = Math.round(ex * (1 + g)), dep = Math.round(ex * (D.deposit || 0.5)), depInc = Math.round(dep * (1 + g));
    return {ex: ex, inc: inc, gst: inc - ex, dep: dep, depInc: depInc, bal: ex - dep, balInc: inc - depInc, perM2: o.area > 0 ? Math.round(o.ex / o.area) : 0}; };
  const find = (b, f) => O.find(o => bOf(o) === b && fOf(o) === f);
  const cur = () => find(pickB, pickF) || O[0];
  const imgOf = o => o.img || (O.find(x => bOf(x) === bOf(o) && x.img) || {}).img || '';
  const label = o => o.name + (o.frameName ? ', ' + o.frameName + ' frame' : '');
  // Timber or Composite first when the quote has both; older links don't say, so go by the board name
  const kOf = o => (o.timber != null ? o.timber : !/eva|moisture|trex|composite|modwood|ekodeck|millboard|newtech|futurewood|clickdeck/i.test(o.name + ' ' + bOf(o))) ? 'timber' : 'composite';
  const KINDS = [['timber', 'Timber', 'Natural hardwood, oiled'], ['composite', 'Composite', 'Low maintenance, no oiling']];
  const twoKinds = !accepted && BD.some(b => kOf(b) === 'timber') && BD.some(b => kOf(b) === 'composite');
  const C = D.client, B = D.biz || {};
  document.title = 'Your deck quote' + (B.name ? ' | ' + B.name : '');

  app.innerHTML =
    '<h1>Your deck quote' + (C && C.name ? ', ' + esc(C.name.split(/\s+/)[0]) : '') + '</h1>' +
    '<p class="sub">' + (C && C.suburb ? esc(C.suburb) + ' · ' : '') + 'Prepared ' + esc(day(D.created)) + (accepted ? '' : ' · Valid until ' + esc(day(res.expires_at))) + '</p>' +
    '<div class="grid"><div>' +
      '<div class="card"><div class="picwrap"><img class="pic" id="pic" alt="3D view of your deck"><img class="pic pic2" id="pic2" alt="" aria-hidden="true"></div>' +
        '<p class="meta" style="margin:8px 0 0"><b id="picName"></b>' + (BD.length > 1 && !accepted ? ' Pick another board to see your deck in that colour.' : '') + ' Artist\'s impression. Colours and finishes are a guide only.</p></div>' +
      '<div class="card"><h2>Project overview</h2><p class="pre" id="text"></p></div>' +
      (D.plan ? '<div class="card plan"><h2>Deck plan</h2>' + D.plan + '</div>' : '') +
      (B.terms ? '<div class="card"><h2>Terms</h2><div class="pre meta">' + esc(B.terms) + '</div></div>' : '') +
    '</div><div class="side">' +
      '<div class="card"><h2>' + (accepted ? 'Your decking' : (BD.length > 1 ? 'Choose your decking' : 'Your decking')) + '</h2>' + (twoKinds ? '<div class="opts kinds" id="kopts"></div>' : '') + '<div class="opts" id="opts"></div></div>' +
      (FR.length > 1 ? '<div class="card"><h2>' + (accepted ? 'Your framework' : 'Choose your framework') + '</h2>' + (accepted ? '' : '<p class="meta" style="margin:0 0 10px">The frame the boards sit on. Prices are for the whole deck in the boards you\'ve picked.</p>') + '<div class="opts" id="fopts"></div></div>' : '') +
      '<div class="card" id="xcard" hidden><h2>' + (accepted ? 'Extras' : 'Optional extras') + '</h2>' + (accepted ? '' : '<p class="meta" style="margin:0 0 10px">Not in the deck price. Tick any you\'d like added.</p>') + '<div class="opts" id="xopts"></div></div>' +
      '<div class="card"><h2>Price</h2><table><tbody id="price"></tbody></table></div>' +
      '<div class="card noprint" id="acceptBox"></div>' +
    '</div></div>' +
    '<footer>' + esc(B.name || '') + (B.abn ? ' · ABN ' + esc(B.abn) : '') + (B.phone ? ' · ' + esc(B.phone) : '') + (B.email ? ' · <a href="mailto:' + esc(B.email) + '">' + esc(B.email) + '</a>' : '') + '</footer>';

  const paint = () => {
    const o = cur(), X = o.extras || [];
    chosen = chosen.filter(k => X.some(e => e.key === k)); // an extra not offered with these boards drops off
    const p = priceOf(o), picked = xOf(o);
    // the boards, priced on the picked framework; the frameworks, priced in the picked boards
    const ko = document.getElementById('kopts'), pickK = kOf(find(pickB, pickF) || o);
    if (ko) ko.innerHTML = KINDS.map(k => { const xs = BD.filter(b => kOf(b) === k[0]).map(b => find(bOf(b), pickF) || b), lo = Math.min.apply(null, xs.map(x => x.ex));
      return '<label class="opt"><input type="radio" name="kind" value="' + k[0] + '"' + (pickK === k[0] ? ' checked' : '') + '><b>' + k[1] + '</b><small>' + k[2] + '</small><small>' +
        (xs.length > 1 ? 'From ' : '') + cash(lo) + ' + GST</small></label>'; }).join('');
    document.getElementById('opts').innerHTML = BD.filter(b => !ko || kOf(b) === pickK).map(b => { const x = find(bOf(b), pickF) || b, on = bOf(b) === pickB, img = imgOf(b);
      return '<label class="opt' + (accepted ? ' locked' : '') + '"><input type="radio" name="board" value="' + esc(bOf(b)) + '"' + (on ? ' checked' : '') + (accepted && !on ? ' disabled' : '') + '>' +
        (BD.length > 1 && img ? '<img class="th" src="' + esc(img) + '" alt="">' : '') + '<span class="nm">' + esc(x.name) + '<small>' + cash(priceOf(x).perM2) + ' per m² + GST</small></span><span class="pr">' + cash(x.ex) + '<small>+ GST' + ((x.extras || []).length ? ', deck only' : '') + '</small></span></label>'; }).join('');
    const fo = document.getElementById('fopts');
    if (fo) fo.innerHTML = FR.map(f => { const x = find(pickB, fOf(f)) || f, on = fOf(f) === pickF;
      return '<label class="opt' + (accepted ? ' locked' : '') + '"><input type="radio" name="frame" value="' + esc(fOf(f)) + '"' + (on ? ' checked' : '') + (accepted && !on ? ' disabled' : '') + '>' +
        '<span class="nm">' + esc(x.frameName || '') + '<small>' + esc(x.frameWhy || '') + '</small></span><span class="pr">' + cash(x.ex) + '<small>+ GST</small></span></label>'; }).join('');
    // cross-fade to the picked board's picture: the new one fades in on top, then becomes the base
    const pic = document.getElementById('pic'), top = document.getElementById('pic2'), src = imgOf(o);
    document.getElementById('picName').textContent = BD.length > 1 ? 'Shown in ' + o.name + '.' : '';
    if (!pic.getAttribute('src')) pic.src = src;
    else if (pic.getAttribute('src') !== src) {
      top.style.transition = 'none'; top.style.opacity = 0; top.src = src;
      requestAnimationFrame(() => { top.style.transition = ''; top.style.opacity = 1; });
      clearTimeout(top._t); top._t = setTimeout(() => { pic.src = src; top.style.transition = 'none'; top.style.opacity = 0; }, 380);
    }
    document.getElementById('text').textContent = (o.text || '') + (picked.length ? '\n\nAdded: ' + picked.map(e => e.name).join(', ') + '.' : '');
    const xc = document.getElementById('xcard'), shown = accepted ? picked : X;
    xc.hidden = !shown.length;
    document.getElementById('xopts').innerHTML = shown.map(e => '<label class="opt' + (accepted ? ' locked' : '') + '"><input type="checkbox" value="' + esc(e.key) + '"' + (chosen.indexOf(e.key) >= 0 ? ' checked' : '') + (accepted ? ' disabled' : '') + '>' +
      '<span class="nm">' + esc(e.name) + '</span><span class="pr">+ ' + cash(e.ex) + '<small>+ GST</small></span></label>').join('');
    document.getElementById('price').innerHTML =
      (picked.length ? '<tr><td>Deck in ' + esc(label(o)) + '</td><td>' + cash(o.ex) + '</td></tr>' + picked.map(e => '<tr><td>' + esc(e.name) + '</td><td>' + cash(e.ex) + '</td></tr>').join('') : '') +
      '<tr class="total"><td>Price</td><td>' + cash(p.ex) + '<br><span class="meta">+ GST</span></td></tr>' +
      (p.perM2 && !picked.length ? '<tr><td>Price per m² <span class="meta">(' + o.area + ' m²)</span></td><td>' + cash(p.perM2) + '<br><span class="meta">+ GST</span></td></tr>' : '') +
      '<tr><td>Deposit to secure your start date (' + Math.round((D.deposit || 0.5) * 100) + '%)</td><td>' + cash(p.dep) + '<br><span class="meta">+ GST</span></td></tr>' +
      '<tr><td>Balance on completion</td><td>' + cash(p.bal) + '<br><span class="meta">+ GST</span></td></tr>';
    if (!accepted) { const b = document.getElementById('acceptBtn'); if (b) b.textContent = 'Accept: ' + label(o) + ', ' + cash(p.ex) + ' + GST'; }
  };

  const box = document.getElementById('acceptBox');
  const ref = 'DECK-' + id.slice(0, 6).toUpperCase();
  const copyBtn = v => '<button type="button" class="btn copy" data-copy="' + esc(v) + '" style="padding:6px 12px;font-size:14px">Copy</button>';
  const row = (k, v, big, cv) => '<tr><td>' + esc(k) + '<br><b' + (big ? ' style="font-size:20px"' : '') + '>' + esc(v) + '</b></td><td style="vertical-align:middle">' + copyBtn(cv || v) + '</td></tr>';
  const bankRows = () => String(B.bank || '').split(/\n+/).map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^([^:]{1,40}):\s*(.+)$/); return m ? row(m[1], m[2]) : '<tr><td colspan="2">' + esc(s) + '</td></tr>'; }).join('');
  const paidPart = () => {
    if (!B.bank) return '<p class="meta" style="margin-top:12px">We\'ll send you the deposit invoice shortly.</p>';
    const o = cur(), p = priceOf(o);
    if (res.deposit_claimed_at) return '<div class="ok" style="margin-top:12px"><b>Deposit sent on ' + esc(day(res.deposit_claimed_at)) + '.</b><br>Thanks! We\'ll confirm once it lands in our account and lock in your start date.</div>' +
      '<details><summary class="meta">Payment details</summary><table><tbody>' + row('Amount to transfer (with GST)', cash(p.depInc), false, p.depInc.toFixed(2)) + row('Reference', ref) + bankRows() + '</tbody></table></details>';
    return '<button type="button" class="btn primary big" id="payBtn" style="margin-top:12px">Pay deposit: ' + cash(p.dep) + ' + GST</button>' +
      '<div id="payBox" hidden style="margin-top:14px"><h2>Pay by bank transfer</h2><p class="meta" style="margin:0 0 6px">Use your banking app. Please put the reference in so we can match your payment.</p>' +
      '<table><tbody>' + row('Amount to transfer (with GST)', cash(p.depInc), true, p.depInc.toFixed(2)) + row('Reference', ref, true) + bankRows() + '</tbody></table>' +
      '<p class="meta">A bank transfer can take up to a business day to arrive.</p>' +
      '<button type="button" class="btn primary big" id="paidBtn">I\'ve sent the deposit</button><p class="err" id="payErr" hidden></p></div>';
  };
  const wirePay = () => {
    box.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => {
      const v = b.dataset.copy, ok = () => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(ok, () => {}); }));
    const pb = document.getElementById('payBtn'); if (pb) pb.addEventListener('click', () => { document.getElementById('payBox').hidden = false; pb.hidden = true; });
    const sent = document.getElementById('paidBtn');
    if (sent) sent.addEventListener('click', async () => {
      const o = cur(), p = priceOf(o), err = document.getElementById('payErr');
      sent.disabled = true; sent.textContent = 'Sending...'; err.hidden = true;
      let ok = false; try { ok = await rpc('claim_deposit', {q: id}); } catch (e) { console.warn(e); }
      if (!ok) { err.innerHTML = 'Sorry, that didn\'t go through. Please try again, or ' + contact() + '.'; err.hidden = false; sent.disabled = false; sent.textContent = 'I\'ve sent the deposit'; return; }
      if (S.web3formsKey) fetch('https://api.web3forms.com/submit', {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({access_key: S.web3formsKey, subject: 'Deposit sent: ' + ((res.choice && res.choice.name) || (C && C.name) || 'client') + ', ' + cash(p.dep) + ' + GST' + ', ref ' + ref, from_name: 'Pronto website', botcheck: '',
          Client: (C && C.name) || '-', 'Accepted by': (res.choice && res.choice.name) || '-', Suburb: (C && C.suburb) || '-', Amount: cash(p.dep) + ' + GST (' + cash(p.depInc) + ' transferred)', Reference: ref,
          Note: 'The client says they have sent the deposit by bank transfer. Check it has landed before you lock in the start date.'})}).catch(e => console.warn(e));
      res.deposit_claimed_at = new Date().toISOString(); show(res);
    });
  };
  if (accepted) {
    const o = cur(), p = priceOf(o);
    box.innerHTML = '<div class="ok"><b>Quote accepted on ' + esc(day(res.accepted_at)) + '.</b><br>' + esc(label(o)) + (xOf(o).length ? ' with ' + esc(xOf(o).map(e => e.name).join(', ')) : '') + ', ' + cash(p.ex) + ' + GST. Thank you! We\'ll be in touch to lock in your start date.</div>' + paidPart();
    wirePay();
  } else {
    box.innerHTML = '<h2>Happy with it?</h2><p class="meta" style="margin:0">Pick your ' + (FR.length > 1 ? 'boards and framework' : 'boards') + ' above, then accept below.' + (B.bank ? ' You can then pay the ' + Math.round((D.deposit || 0.5) * 100) + '% deposit by bank transfer straight away to lock in your start date.' : ' We\'ll be in touch to confirm your start date and send the deposit invoice.') + '</p>' +
      '<label class="f">Your full name<input type="text" id="who" autocomplete="name" maxlength="120"></label>' +
      '<label class="chk"><input type="checkbox" id="agree"><span>I accept this quote' + (B.terms ? ' and the terms' : '') + '.</span></label>' +
      '<button type="button" class="btn primary big" id="acceptBtn" disabled>Accept</button><p class="err" id="err" hidden></p>' +
      '<p class="meta" style="margin-top:12px">Questions first? ' + contact() + '.</p>';
    const who = document.getElementById('who'), agree = document.getElementById('agree'), btn = document.getElementById('acceptBtn'), err = document.getElementById('err');
    const ready = () => { btn.disabled = !(who.value.trim().length > 1 && agree.checked); };
    who.addEventListener('input', ready); agree.addEventListener('change', ready);
    btn.addEventListener('click', async () => {
      const o = cur(), p = priceOf(o), name = who.value.trim();
      btn.disabled = true; btn.textContent = 'Sending...'; err.hidden = true;
      let ok = false;
      const picked = xOf(o);
      try { ok = await rpc('accept_shared_quote', {q: id, pick: o.id, who: name, extras: picked.map(e => e.key)}); } catch (e) { console.warn(e); }
      if (!ok) { err.innerHTML = 'Sorry, that didn\'t go through. Please try again, or ' + contact() + '.'; err.hidden = false; btn.disabled = false; paint(); return; }
      if (S.web3formsKey) { // let the builder know straight away
        fetch('https://api.web3forms.com/submit', {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'},
          body: JSON.stringify({access_key: S.web3formsKey, subject: 'Quote accepted: ' + name + (C && C.suburb ? ', ' + C.suburb : '') + ', ' + cash(p.ex) + ' + GST', from_name: 'Pronto website', botcheck: '',
            'Accepted by': name, Client: (C && C.name) || '-', Suburb: (C && C.suburb) || '-', Deck: D.title || '-', Boards: o.name, Framework: o.frameName || '-', Extras: picked.length ? picked.map(e => e.name + ' (' + cash(e.ex) + ' + GST)').join(', ') : 'None',
            Price: cash(p.ex) + ' + GST', Deposit: cash(p.dep) + ' + GST', Note: 'The quote board picks this up on its next sync and updates the lead.'})}).catch(e => console.warn(e));
      }
      res.choice = {option: o.id, name: name, extras: picked.map(e => e.key)}; res.accepted_at = new Date().toISOString();
      show(res); window.scrollTo({top: 0, behavior: 'smooth'});
    });
  }
  document.getElementById('opts').addEventListener('change', e => { if (e.target.name === 'board' && !accepted) { pickB = e.target.value; paint(); } });
  const ko = document.getElementById('kopts');
  if (ko) ko.addEventListener('change', e => { if (e.target.name !== 'kind') return; const k = e.target.value;
    if (kOf(cur()) !== k) { const b = BD.find(x => kOf(x) === k); if (b) pickB = bOf(b); } paint(); });
  const fo = document.getElementById('fopts'); if (fo) fo.addEventListener('change', e => { if (e.target.name === 'frame' && !accepted) { pickF = e.target.value; paint(); } });
  document.getElementById('xopts').addEventListener('change', e => { if (accepted || e.target.type !== 'checkbox') return; const k = e.target.value; chosen = chosen.filter(x => x !== k); if (e.target.checked) chosen.push(k); paint(); });
  paint();
}
})();
