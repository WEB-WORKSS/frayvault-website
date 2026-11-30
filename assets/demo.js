/* Frayvault interactive demo. Runs entirely in the browser on fictional sample data.
   No network calls, no AI model: all "answers" are scripted from the calculated sample results. */
(function () {
  'use strict';
  var app = document.getElementById('demo-app');
  var dataEl = document.getElementById('demo-data');
  if (!app || !dataEl) return;
  var D = JSON.parse(dataEl.textContent);
  var KEY = 'frayvault-demo-v1';

  // ---------- state ----------
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  var S = Object.assign({ flags: {}, reasons: {}, confirmed: {}, disputes: [] }, load());
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- helpers ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function carrier(k) { return D.carriers[k]; }
  function inv(id) { for (var i = 0; i < D.invoices.length; i++) if (D.invoices[i].id === id) return D.invoices[i]; return null; }
  function billed(i) { return i.lines.reduce(function (s, l) { return s + l.billed; }, 0); }
  function isDup(i) { return i.flags.some(function (f) { return f.type === 'Duplicate'; }); }
  function expected(i) { return isDup(i) ? 0 : i.lines.reduce(function (s, l) { return s + l.expected; }, 0); }
  function flagState(i, f) { return S.flags[i.id + ':' + f.id] || 'open'; }
  function dispute(id) { for (var k = 0; k < S.disputes.length; k++) if (S.disputes[k].inv === id) return S.disputes[k]; return null; }
  function accepted(i) { return i.flags.filter(function (f) { return flagState(i, f) === 'accepted'; }); }
  function openFlags(i) { return i.flags.filter(function (f) { return flagState(i, f) === 'open'; }); }
  function slug(name) { return name.toLowerCase().replace(/[^a-z]+/g, ''); }
  function status(i) {
    if (i.lowConfidence && !S.confirmed[i.id]) return ['review', 'Needs review', 'chip-review'];
    if (openFlags(i).length) return ['flagged', i.flags.length + ' flag' + (i.flags.length > 1 ? 's' : '') + ' open', 'chip-flag'];
    var acc = accepted(i);
    if (acc.length) {
      var d = dispute(i.id);
      if (d && d.status === 'sent') return ['disputed', 'Disputed', 'chip-muted'];
      return ['accepted', 'Ready to dispute', 'chip-flag'];
    }
    return ['verified', 'Verified', 'chip-ok'];
  }
  function identifiedOpen() { // flags not dismissed
    var t = 0; D.invoices.forEach(function (i) { i.flags.forEach(function (f) { if (flagState(i, f) !== 'dismissed') t += f.amount; }); }); return t;
  }
  function head(title, sub, right) {
    return '<div class="d-head"><div><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + (right || '') + '</div>';
  }
  function kpi(label, value, note) { return '<div class="kpi"><span>' + label + '</span><strong>' + value + '</strong>' + (note ? '<small>' + note + '</small>' : '') + '</div>'; }

  // ---------- views ----------
  var filter = 'all', query = '';
  function inbox() {
    var counts = { all: 0, flagged: 0, review: 0, verified: 0, accepted: 0, disputed: 0 };
    D.invoices.forEach(function (i) { counts.all++; counts[status(i)[0]]++; });
    var total = D.invoices.reduce(function (s, i) { return s + billed(i); }, 0);
    var tabs = [['all', 'All'], ['flagged', 'Flagged'], ['review', 'Needs review'], ['accepted', 'Ready to dispute'], ['disputed', 'Disputed'], ['verified', 'Verified']];
    var rows = D.invoices.filter(function (i) {
      var st = status(i)[0];
      var q = query.toLowerCase();
      var hit = !q || (i.id + ' ' + carrier(i.carrier).name + ' ' + i.lane + ' ' + i.pro + ' ' + i.bol).toLowerCase().indexOf(q) > -1;
      return hit && (filter === 'all' || filter === st);
    }).map(function (i) {
      var st = status(i), v = billed(i) - expected(i);
      return '<tr data-href="/demo/invoices/' + i.id + '/"><td><a href="/demo/invoices/' + i.id + '/" class="mono">' + i.id + '</a></td><td>' + esc(carrier(i.carrier).name) + '<small>' + carrier(i.carrier).mode + '</small></td><td>' + esc(i.lane) + '</td><td class="mono">' + i.invoiceDate + '</td><td class="num">' + money(billed(i)) + '</td><td class="num ' + (v > 0.004 ? 'neg' : '') + '">' + (v > 0.004 ? '+' + money(v) : (i.lowConfidence && !S.confirmed[i.id] ? '—' : money(0))) + '</td><td><span class="chip ' + st[2] + '">' + st[1] + '</span></td></tr>';
    }).join('');
    app.innerHTML = head('Invoice audit', 'Carrier invoices received this period, checked against confirmed rate rules.') +
      '<div class="kpis">' + kpi('Invoices audited', D.invoices.length) + kpi('Billed', money(total)) + kpi('Discrepancies identified', money(identifiedOpen()), 'excludes dismissed flags') + kpi('Awaiting a person', counts.flagged + counts.review, 'flags or low-confidence fields') + '</div>' +
      '<div class="d-toolbar"><div class="tabs" role="tablist">' + tabs.map(function (t) { return '<button role="tab" type="button" aria-selected="' + (filter === t[0]) + '" data-filter="' + t[0] + '">' + t[1] + ' <span>' + (counts[t[0]] || 0) + '</span></button>'; }).join('') + '</div>' +
      '<label class="search"><span class="sr-only">Search invoices</span><input type="search" placeholder="Search ID, carrier, lane, PRO…" value="' + esc(query) + '" data-search></label></div>' +
      '<div class="d-card table-scroll"><table class="d-table"><thead><tr><th>Invoice</th><th>Carrier</th><th>Lane</th><th>Date</th><th class="num">Billed</th><th class="num">Variance</th><th>Status</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="7" class="empty">No invoices match this view.</td></tr>') + '</tbody></table></div>' +
      '<p class="d-note">Tip: open <a href="/demo/invoices/DEMO-INV-1001/">DEMO-INV-1001</a> to review flags, or <a href="/demo/invoices/DEMO-INV-1008/">DEMO-INV-1008</a> to see how an unreadable field is handled.</p>';
  }

  function sourceDoc(i) {
    var c = carrier(i.carrier);
    var lc = i.lowConfidence;
    return '<div class="srcdoc" aria-label="Rendered sample source invoice">' +
      '<div class="srcdoc-top"><strong>' + esc(c.name.toUpperCase()) + '</strong><span>FREIGHT INVOICE</span></div>' +
      '<div class="srcdoc-grid">' +
      '<span>Invoice</span><b class="hl">' + i.id + '</b><span>PRO</span><b class="hl">' + i.pro + '</b>' +
      '<span>BOL</span><b class="hl">' + i.bol + '</b><span>Ship date</span><b class="hl">' + i.shipDate + '</b>' +
      '<span>Bill to</span><b>' + esc(D.shipper) + '</b><span>Lane</span><b>' + esc(i.lane) + '</b>' +
      (lc ? '<span>Weight</span><b class="hl low" title="Confidence ' + lc.confidence + '%">' + esc(lc.value) + '</b>' : '') +
      '</div><table><tbody>' + i.lines.map(function (l) { return '<tr><td>' + l.code + '</td><td>' + esc(l.desc) + '</td><td class="num hl">' + money(l.billed) + '</td></tr>'; }).join('') +
      '<tr class="tot"><td></td><td>Amount due</td><td class="num">' + money(billed(i)) + '</td></tr></tbody></table>' +
      '<p class="srcdoc-foot">Highlighted fields were extracted. ' + (lc ? 'Dashed field: low confidence.' : 'All fields read at high confidence.') + '</p></div>';
  }

  var QUESTIONS = {
    why: 'Why was this invoice flagged?',
    terms: 'Which contract terms apply?',
    pay: 'What should we pay?',
    fill: 'Can you fill in the missing value?',
  };
  function answer(i, q) {
    var c = carrier(i.carrier);
    if (q === 'why') {
      if (!i.flags.length && !i.lowConfidence) return 'Nothing was flagged. Every line on ' + i.id + ' matches ' + c.contract + ' for the ship date ' + i.shipDate + '.';
      if (!i.flags.length) return 'No charge is flagged, but the audit is paused: the field "' + i.lowConfidence.field + '" was read at ' + i.lowConfidence.confidence + '% confidence. A person needs to confirm it before the invoice can be verified.';
      return i.flags.map(function (f) { return f.title + ' (' + money(f.amount) + '). ' + f.detail; }).join('\n\n');
    }
    if (q === 'terms') {
      var ct = D.contracts.filter(function (x) { return x.id === c.contract; })[0];
      var refs = i.lines.map(function (l) { return l.ref; });
      return 'Agreement ' + ct.id + ' (effective ' + ct.effective + ') applies to ship date ' + i.shipDate + ':\n' +
        ct.rules.filter(function (r) { return refs.indexOf(r.ref) > -1; }).map(function (r) { return '• ' + r.ref + ' ' + r.item + ': ' + r.rule; }).join('\n');
    }
    if (q === 'pay') {
      if (i.lowConfidence && !S.confirmed[i.id]) return 'I can\'t give a payable amount yet, because one field is unconfirmed. Once the weight is confirmed, the rule engine will recalculate.';
      var b = billed(i), e = expected(i);
      if (Math.abs(b - e) < 0.005) return 'The calculated amount matches the invoice: ' + money(b) + '. It can be released for payment.';
      if (isDup(i)) return 'If the duplicate is confirmed, nothing further is owed on this invoice: the same charges (' + money(b) + ') were already approved on DEMO-INV-0987.';
      return 'Billed ' + money(b) + '. Calculated from confirmed rules: ' + money(e) + '. If you accept the flags, the short-pay or dispute amount is ' + money(b - e) + '. The figure comes from the rule engine, not from me.';
    }
    if (q === 'fill') {
      if (i.lowConfidence) return 'No. The weight on the scan is partly unreadable ("' + i.lowConfidence.value + '"), and I don\'t fill in values I can\'t see. Please confirm it from the BOL or the carrier\'s portal.';
      return 'There are no missing values on this invoice. If a field were missing, I would not guess it; the invoice would be held for a person.';
    }
    return '';
  }

  function invoiceView(id) {
    var i = inv(id);
    if (!i) { app.innerHTML = head('Invoice not found', 'There is no sample invoice with that ID.') + '<p><a href="/demo/">Back to invoices</a></p>'; return; }
    var c = carrier(i.carrier), st = status(i), b = billed(i), e = expected(i);
    var lines = i.lines.map(function (l) {
      var d = isDup(i) ? 0 : l.billed - l.expected;
      return '<tr class="' + (d > 0.004 ? 'is-off' : '') + '"><td><span class="code">' + l.code + '</span>' + esc(l.desc) + '</td><td class="num">' + money(l.billed) + '</td><td class="num">' + money(l.expected) + '</td><td class="num var">' + (d > 0.004 ? '+' + money(d) : '<span class="ok">✓</span>') + '</td><td><span class="code">' + l.ref + '</span></td></tr>';
    }).join('');
    var flags = i.flags.map(function (f) {
      var fs = flagState(i, f);
      var reason = S.reasons[i.id + ':' + f.id];
      return '<article class="flag-card is-' + fs + '"><div class="flag-top"><span class="chip chip-flag">' + esc(f.type) + '</span><strong class="mono">' + money(f.amount) + '</strong></div>' +
        '<h3>' + esc(f.title) + '</h3><p>' + esc(f.detail) + '</p>' +
        '<ul class="evidence">' + f.evidence.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        (fs === 'open'
          ? '<div class="flag-actions"><button class="btn btn-primary btn-sm" type="button" data-act="accept" data-flag="' + f.id + '">Accept flag</button>' +
            '<label class="sr-only" for="r-' + f.id + '">Reason for dismissing</label><select id="r-' + f.id + '" data-reason="' + f.id + '"><option value="">Dismiss with reason…</option><option>Charge approved by operations</option><option>Contract amendment not loaded</option><option>Carrier already credited</option></select></div>'
          : '<div class="flag-done">' + (fs === 'accepted' ? '✓ Accepted by you' : '✕ Dismissed: ' + esc(reason || '')) + ' · <button type="button" class="linkbtn" data-act="undo" data-flag="' + f.id + '">Undo</button></div>') +
        '</article>';
    }).join('');
    var lc = i.lowConfidence && !S.confirmed[i.id] ? '<article class="flag-card is-review"><div class="flag-top"><span class="chip chip-review">Low confidence</span><strong class="mono">' + i.lowConfidence.confidence + '%</strong></div>' +
      '<h3>Confirm "' + esc(i.lowConfidence.field) + '"</h3><p>' + esc(i.lowConfidence.note) + '</p>' +
      '<form class="confirm-form" data-confirm><label for="cw">Weight from BOL ' + i.bol + '</label><div><input id="cw" inputmode="numeric" placeholder="e.g. 18,420" required pattern="[0-9,]{3,7}"><button class="btn btn-primary btn-sm" type="submit">Confirm</button></div></form></article>'
      : (i.lowConfidence ? '<div class="flag-done">✓ Weight confirmed by you (' + esc(S.confirmed[i.id]) + ' lb). Recalculated: no variance.</div>' : '');
    var d = dispute(i.id);
    var acc = accepted(i);
    var disputeBox = acc.length ? '<div class="d-card dispute-cta"><div><h3>' + (d ? (d.status === 'sent' ? 'Dispute marked as sent' : 'Dispute draft ready') : 'Ready to dispute ' + money(acc.reduce(function (s, f) { return s + f.amount; }, 0))) + '</h3><p>' + (d ? 'See it on the <a href="/demo/disputes/">Disputes</a> page.' : 'Generate an evidence-backed claim to ' + esc(c.name) + ' from the accepted flags.') + '</p></div>' + (d ? '' : '<button class="btn btn-primary" type="button" data-act="draft">Create dispute draft</button>') + '</div>' : '';
    var qs = Object.keys(QUESTIONS).map(function (k) { return '<button type="button" class="q" data-q="' + k + '">' + QUESTIONS[k] + '</button>'; }).join('');

    app.innerHTML = '<p class="crumbs"><a href="/demo/">Invoices</a> / <span class="mono">' + i.id + '</span></p>' +
      head('<span class="mono">' + i.id + '</span>', esc(c.name) + ' · ' + c.mode + ' · ' + esc(i.lane) + ' · PRO ' + i.pro + ' · BOL ' + i.bol, '<span class="chip ' + st[2] + ' chip-lg">' + st[1] + '</span>') +
      '<div class="kpis kpis-3">' + kpi('Billed', money(b)) + kpi('Calculated from rules', (i.lowConfidence && !S.confirmed[i.id]) ? '—' : money(e)) + kpi('Variance', (i.lowConfidence && !S.confirmed[i.id]) ? 'Paused' : money(b - e)) + '</div>' +
      '<div class="inv-grid"><div class="inv-left"><h2 class="d-h2">Source document</h2>' + sourceDoc(i) + '</div>' +
      '<div class="inv-right"><h2 class="d-h2">Audit against ' + c.contract + '</h2><div class="d-card table-scroll"><table class="audit-table"><thead><tr><th>Line</th><th class="num">Billed</th><th class="num">Contract</th><th class="num">Variance</th><th>Rule</th></tr></thead><tbody>' + lines + '</tbody></table></div>' +
      (flags || lc ? '<h2 class="d-h2">' + (i.flags.length ? 'Flags' : 'Needs review') + '</h2>' + lc + flags : '<div class="flag-done ok">✓ All lines match the agreement. Ready for payment release.</div>') +
      disputeBox +
      '<h2 class="d-h2">Ask about this invoice</h2><div class="d-card ask"><div class="qs">' + qs + '</div><div class="chat" id="chat"></div><p class="d-note">Scripted demo responses generated from the sample calculation. Not live AI output.</p></div>' +
      '</div></div>';
  }

  function draftBody(i) {
    var c = carrier(i.carrier), acc = accepted(i);
    var total = acc.reduce(function (s, f) { return s + f.amount; }, 0);
    return 'To: billing@' + slug(c.name) + '.example\nSubject: Billing correction request: ' + i.id + ' / PRO ' + i.pro + '\n\nHello ' + c.name + ' billing team,\n\n' +
      'We have reviewed invoice ' + i.id + ' (PRO ' + i.pro + ', BOL ' + i.bol + ', ' + i.lane + ', shipped ' + i.shipDate + ') against agreement ' + c.contract + ' and are requesting a credit of ' + money(total) + ':\n\n' +
      acc.map(function (f, n) { return (n + 1) + '. ' + f.title + ': ' + money(f.amount) + '\n   ' + f.detail; }).join('\n\n') +
      '\n\nSupporting documents:\n' + acc.map(function (f) { return f.evidence.map(function (x) { return '- ' + x; }).join('\n'); }).join('\n') +
      '\n\nPlease issue a corrected invoice or credit memo. Thank you.\n\n' + D.shipper + ' Accounts Payable';
  }

  function disputesView() {
    var list = S.disputes.map(function (d) {
      var i = inv(d.inv);
      return '<article class="d-card dispute"><div class="dispute-top"><div><a class="mono" href="/demo/invoices/' + i.id + '/">' + i.id + '</a> · ' + esc(carrier(i.carrier).name) + '</div><div><strong class="mono">' + money(d.amount) + '</strong> <span class="chip ' + (d.status === 'sent' ? 'chip-muted' : 'chip-review') + '">' + (d.status === 'sent' ? 'Marked as sent (simulated)' : 'Draft · not sent') + '</span></div></div>' +
        '<label class="sr-only" for="dt-' + i.id + '">Dispute text for ' + i.id + '</label><textarea id="dt-' + i.id + '" class="draft" data-draft="' + i.id + '"' + (d.status === 'sent' ? ' readonly' : '') + '>' + esc(d.body) + '</textarea>' +
        '<div class="flag-actions"><button class="btn btn-secondary btn-sm" type="button" data-act="copy" data-inv="' + i.id + '">Copy text</button>' +
        (d.status === 'sent' ? '' : '<button class="btn btn-primary btn-sm" type="button" data-act="send" data-inv="' + i.id + '">Mark as sent (simulated)</button>') +
        '<button class="linkbtn" type="button" data-act="delete" data-inv="' + i.id + '">Delete draft</button></div></article>';
    }).join('');
    app.innerHTML = head('Disputes', 'Claims drafted from accepted flags. In the product, reviewers send these from their own mailbox; here nothing is sent.') +
      '<div class="kpis kpis-3">' + kpi('Drafts', S.disputes.filter(function (d) { return d.status !== 'sent'; }).length) + kpi('Marked as sent', S.disputes.filter(function (d) { return d.status === 'sent'; }).length) + kpi('Total claimed',money(S.disputes.reduce(function (s, d) { return s + d.amount; }, 0))) + '</div>' +
      (list || '<div class="d-card empty-state"><h3>No disputes yet</h3><p>Accept a flag on an invoice, then choose "Create dispute draft". Try <a href="/demo/invoices/DEMO-INV-1003/">DEMO-INV-1003</a> (detention).</p></div>') +
      '<p class="d-note">Dispute text is generated from a template using the accepted sample findings. In the planned product, Amazon Bedrock would draft this for a reviewer to edit.</p>';
  }

  function savingsView() {
    var byCarrier = {}, byLane = {}, byType = {};
    D.invoices.forEach(function (i) { i.flags.forEach(function (f) {
      if (flagState(i, f) === 'dismissed') return;
      byCarrier[i.carrier] = (byCarrier[i.carrier] || 0) + f.amount;
      byLane[i.lane] = (byLane[i.lane] || 0) + f.amount;
      byType[f.type] = (byType[f.type] || 0) + f.amount;
    }); });
    var rec = D.history.recoveredByCarrier;
    var recTotal = Object.keys(rec).reduce(function (s, k) { return s + rec[k]; }, 0);
    var inDispute = S.disputes.filter(function (d) { return d.status === 'sent'; }).reduce(function (s, d) { return s + d.amount; }, 0);
    function bars(obj, label) {
      var keys = Object.keys(obj).sort(function (a, b) { return obj[b] - obj[a]; });
      var max = Math.max.apply(null, keys.map(function (k) { return obj[k]; }).concat([1]));
      return keys.map(function (k) { return '<div class="bar-row"><span class="bar-l">' + esc(label(k)) + '</span><span class="bar-track"><span class="bar-fill" style="width:' + (obj[k] / max * 100).toFixed(1) + '%"></span></span><span class="bar-v">' + money(obj[k]) + '</span></div>'; }).join('') || '<p class="muted">Nothing identified in this view.</p>';
    }
    var months = D.history.months.concat([{ m: 'Nov', identified: identifiedOpen(), recovered: 0, current: true }]);
    var mmax = Math.max.apply(null, months.map(function (m) { return m.identified; }));
    var cols = months.map(function (m) {
      return '<div class="col"><div class="col-bars"><span class="cb id" style="height:' + (m.identified / mmax * 100).toFixed(1) + '%" title="Identified ' + money(m.identified) + '"></span><span class="cb rc" style="height:' + (m.recovered / mmax * 100).toFixed(1) + '%" title="Recovered ' + money(m.recovered) + '"></span></div><span class="col-l">' + m.m + (m.current ? '*' : '') + '</span></div>';
    }).join('');
    app.innerHTML = head('Savings', 'Identified, disputed and recovered amounts. Jul–Oct are fictional history; November reflects your actions in this demo.') +
      '<div class="kpis">' + kpi('Identified this period', money(identifiedOpen())) + kpi('Marked as disputed', money(inDispute)) + kpi('Recovered, Jul–Oct', money(recTotal), 'sample history') + kpi('Invoices verified clean', D.invoices.filter(function (i) { return status(i)[0] === 'verified'; }).length + ' of ' + D.invoices.length) + '</div>' +
      '<div class="sv-grid"><div class="d-card"><h2 class="d-h2">Identified vs. recovered by month</h2><div class="colchart">' + cols + '</div><p class="legend"><span class="lg id"></span>Identified <span class="lg rc"></span>Recovered <span class="muted">· *in progress, no recoveries yet</span></p></div>' +
      '<div class="d-card"><h2 class="d-h2">This period by carrier</h2><div class="bars">' + bars(byCarrier, function (k) { return carrier(k).name; }) + '</div></div>' +
      '<div class="d-card"><h2 class="d-h2">This period by lane</h2><div class="bars">' + bars(byLane, function (k) { return k; }) + '</div></div>' +
      '<div class="d-card"><h2 class="d-h2">By error type</h2><div class="bars">' + bars(byType, function (k) { return k; }) + '</div></div></div>';
  }

  function contractsView() {
    app.innerHTML = head('Rate rules', 'Contract terms as structured rules. In the planned product, AI proposes these from the agreement text and a person confirms each one before it is used.') +
      D.contracts.map(function (ct) {
        return '<section class="d-card ctr"><div class="ctr-top"><div><h2 class="d-h2 mono">' + ct.id + '</h2><p>' + esc(carrier(ct.carrier).name) + ' · effective ' + ct.effective + '</p></div><span class="chip chip-ok">' + ct.rules.length + ' rules confirmed (sample)</span></div>' +
          '<div class="table-scroll"><table class="d-table"><thead><tr><th>Clause</th><th>Charge</th><th>Rule</th></tr></thead><tbody>' +
          ct.rules.map(function (r) { return '<tr><td class="mono">' + r.ref + '</td><td>' + esc(r.item) + '</td><td>' + esc(r.rule) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
      }).join('');
  }

  // ---------- render & events ----------
  var view = app.getAttribute('data-view'), id = app.getAttribute('data-id');
  function render() {
    if (view === 'inbox') inbox();
    else if (view === 'invoice') invoiceView(id);
    else if (view === 'disputes') disputesView();
    else if (view === 'savings') savingsView();
    else if (view === 'contracts') contractsView();
  }
  render();

  function toast(msg) {
    var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.classList.add('on'); }, 10);
    setTimeout(function () { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 300); }, 2600);
  }

  app.addEventListener('click', function (e) {
    var t = e.target.closest('button, tr[data-href]');
    if (!t) return;
    if (t.matches('tr[data-href]')) { if (!e.target.closest('a')) location.href = t.getAttribute('data-href'); return; }
    if (t.dataset.filter) { filter = t.dataset.filter; render(); return; }
    var act = t.dataset.act, i = id ? inv(id) : null;
    if (act === 'accept') { S.flags[i.id + ':' + t.dataset.flag] = 'accepted'; save(); render(); toast('Flag accepted'); }
    if (act === 'undo') { delete S.flags[i.id + ':' + t.dataset.flag]; delete S.reasons[i.id + ':' + t.dataset.flag]; S.disputes = S.disputes.filter(function (d) { return d.inv !== i.id; }); save(); render(); }
    if (act === 'draft') {
      var amount = accepted(i).reduce(function (s, f) { return s + f.amount; }, 0);
      S.disputes.push({ inv: i.id, amount: amount, status: 'draft', body: draftBody(i) }); save();
      location.href = '/demo/disputes/';
    }
    if (act === 'send' || act === 'delete' || act === 'copy') {
      var d = dispute(t.dataset.inv);
      if (act === 'send') { d.status = 'sent'; save(); render(); toast('Marked as sent. Nothing was emailed.'); }
      if (act === 'delete') { S.disputes = S.disputes.filter(function (x) { return x !== d; }); save(); render(); }
      if (act === 'copy') {
        var txt = d.body;
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast('Copied to clipboard'); }, function () { toast('Select the text to copy it'); });
      }
    }
    if (t.dataset.q) {
      var chat = document.getElementById('chat');
      chat.insertAdjacentHTML('beforeend', '<p class="msg user">' + esc(QUESTIONS[t.dataset.q]) + '</p><p class="msg bot">' + esc(answer(i, t.dataset.q)).replace(/\n/g, '<br>') + '<span class="msg-tag">Sample data · scripted</span></p>');
      chat.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  });
  app.addEventListener('change', function (e) {
    var r = e.target.closest('select[data-reason]');
    if (r && r.value) { var i = inv(id); S.flags[i.id + ':' + r.dataset.reason] = 'dismissed'; S.reasons[i.id + ':' + r.dataset.reason] = r.value; save(); render(); toast('Flag dismissed'); }
  });
  app.addEventListener('input', function (e) {
    if (e.target.matches('[data-search]')) {
      query = e.target.value; var pos = e.target.selectionStart; render();
      var s = app.querySelector('[data-search]'); s.focus(); s.setSelectionRange(pos, pos);
    }
    if (e.target.matches('[data-draft]')) { var d = dispute(e.target.dataset.draft); if (d) { d.body = e.target.value; save(); } }
  });
  app.addEventListener('submit', function (e) {
    if (!e.target.matches('[data-confirm]')) return;
    e.preventDefault();
    var input = e.target.querySelector('input');
    if (!input.checkValidity()) { input.setAttribute('aria-invalid', 'true'); input.reportValidity(); return; }
    S.confirmed[id] = input.value; save(); render(); toast('Weight confirmed. Invoice recalculated.');
  });
  var reset = document.querySelector('[data-reset]');
  if (reset) reset.addEventListener('click', function () {
    S = { flags: {}, reasons: {}, confirmed: {}, disputes: [] }; save(); filter = 'all'; query = ''; render(); toast('Demo reset to sample data');
  });
})();
