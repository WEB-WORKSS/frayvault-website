// Product-concept visuals built from the same sample data as /demo. Always labeled as demo/sample data.
import { DEMO } from './demo-data.mjs';
import { esc, money, sampleTag } from './layout.mjs';

const inv = (id) => DEMO.invoices.find((i) => i.id === id);
const carrier = (k) => DEMO.carriers[k].name;
const variance = (i) => i.lines.reduce((s, l) => s + (l.billed - l.expected), 0);
const billed = (i) => i.lines.reduce((s, l) => s + l.billed, 0);

export function heroVisual() {
  const i = inv('DEMO-INV-1001');
  const rows = i.lines.map((l) => {
    const d = l.billed - l.expected;
    return `<tr class="${d > 0.004 ? 'is-off' : ''}"><td><span class="code">${l.code}</span>${esc(l.desc)}</td><td class="num">${money(l.billed)}</td><td class="num">${money(l.expected)}</td><td class="num var">${d > 0.004 ? '+' + money(d) : '<span class="ok">✓</span>'}</td></tr>`;
  }).join('');
  return `<figure class="hero-visual" aria-label="Product concept: audit of sample invoice ${i.id}">
  <div class="hv-card">
    <div class="hv-top">${sampleTag('Demo data')}<span class="hv-status flag">2 flags</span></div>
    <div class="hv-head">
      <div><p class="hv-id">${i.id}</p><p class="hv-meta">${carrier(i.carrier)} · ${esc(i.lane)}</p></div>
      <div class="hv-total"><span>Billed</span><strong>${money(billed(i))}</strong></div>
    </div>
    <table class="audit-table"><thead><tr><th>Line</th><th class="num">Billed</th><th class="num">Contract</th><th class="num">Variance</th></tr></thead><tbody>${rows}</tbody></table>
    <div class="hv-flags">
      ${i.flags.map((f) => `<div class="hv-flag"><span class="chip chip-flag">${esc(f.type)}</span><span>${esc(f.title)}</span><strong>${money(f.amount)}</strong></div>`).join('')}
    </div>
    <div class="hv-foot"><span>Expected ${money(billed(i) - variance(i))}</span><span class="hv-save">Overbilled ${money(variance(i))}</span></div>
  </div>
  <div class="hv-doc" aria-hidden="true">
    <div class="doc-lines"><i></i><i></i><i class="hl"></i><i></i><i class="hl"></i><i></i></div>
    <span class="doc-label">BOL DEMO-B101</span>
  </div>
  <figcaption>Product concept on fictional sample data. <a href="/demo/invoices/${i.id}/">Open this invoice in the demo →</a></figcaption>
</figure>`;
}

export function documentVisual() {
  const i = inv('DEMO-INV-1008');
  return `<div class="viz viz-doc">
  <div class="viz-bar">${sampleTag()}<span>Extraction · ${i.id}</span></div>
  <div class="doc-sheet">
    <div class="doc-row"><span class="doc-k">Carrier</span><span class="doc-v hl-ok">${carrier(i.carrier)}<em>99%</em></span></div>
    <div class="doc-row"><span class="doc-k">PRO</span><span class="doc-v hl-ok">${i.pro}<em>98%</em></span></div>
    <div class="doc-row"><span class="doc-k">BOL</span><span class="doc-v hl-ok">${i.bol}<em>97%</em></span></div>
    <div class="doc-row"><span class="doc-k">Billed weight</span><span class="doc-v hl-low">${esc(i.lowConfidence.value)}<em>${i.lowConfidence.confidence}%</em></span></div>
    <div class="doc-row"><span class="doc-k">Linehaul</span><span class="doc-v hl-ok">${money(i.lines[0].billed)}<em>99%</em></span></div>
  </div>
  <p class="viz-note">Low-confidence field held for a person to confirm. Nothing is guessed.</p>
</div>`;
}

export function tableVisual() {
  const i = inv('DEMO-INV-1007');
  return `<div class="viz">
  <div class="viz-bar">${sampleTag()}<span>Rate match · ${i.id}</span></div>
  <table class="audit-table compact"><thead><tr><th>Line</th><th class="num">Billed</th><th class="num">Contract</th><th>Rule</th></tr></thead><tbody>
  ${i.lines.map((l) => `<tr class="${l.billed - l.expected > 0.004 ? 'is-off' : ''}"><td>${esc(l.desc)}</td><td class="num">${money(l.billed)}</td><td class="num">${money(l.expected)}</td><td><span class="code">${l.ref}</span></td></tr>`).join('')}
  </tbody></table>
  <p class="viz-note">Billed at the superseded DEMO-CTR-MLT-25 rate; current agreement applies from 2026-01-15.</p>
</div>`;
}

export function queueVisual() {
  const flags = DEMO.invoices.flatMap((i) => i.flags.map((f) => ({ ...f, inv: i.id })));
  return `<div class="viz">
  <div class="viz-bar">${sampleTag()}<span>Review queue · ${flags.length} open</span></div>
  <ul class="queue">${flags.map((f) => `<li><span class="chip chip-flag">${esc(f.type)}</span><span class="q-t">${esc(f.title)}<small>${f.inv}</small></span><strong>${money(f.amount)}</strong></li>`).join('')}</ul>
</div>`;
}

export function emailVisual() {
  const i = inv('DEMO-INV-1003');
  const f = i.flags[0];
  return `<div class="viz viz-email">
  <div class="viz-bar">${sampleTag()}<span>Dispute draft · not sent</span></div>
  <div class="email">
    <p class="em-h"><span>To</span>billing@cobaltridge.example</p>
    <p class="em-h"><span>Subject</span>Billing correction request: ${i.id} / PRO ${i.pro}</p>
    <div class="em-body">
      <p>We are requesting a credit of <strong>${money(f.amount)}</strong> on invoice ${i.id}.</p>
      <p>Detention was billed as 4 hours. The signed POD shows 2 h 50 min on site; under §7.1 of ${DEMO.carriers.CRC.contract}, 2 hours are free and one started hour is billable.</p>
      <p class="em-att">Attached: POD ${i.bol} · Contract §7.1 · Invoice ${i.id}</p>
    </div>
  </div>
  <p class="viz-note">Template-generated for the demo. A reviewer edits and sends from their own mailbox.</p>
</div>`;
}

export function chartVisual() {
  const r = DEMO.history.recoveredByCarrier;
  const max = Math.max(...Object.values(r));
  return `<div class="viz">
  <div class="viz-bar">${sampleTag()}<span>Recovered by carrier · Jul–Oct</span></div>
  <div class="bars">${Object.entries(r).map(([k, v]) => `<div class="bar-row"><span class="bar-l">${carrier(k)}</span><span class="bar-track"><span class="bar-fill" style="--w:${(v / max * 100).toFixed(1)}%"></span></span><span class="bar-v">${money(v)}</span></div>`).join('')}</div>
</div>`;
}

export const VISUALS = { document: documentVisual, table: tableVisual, queue: queueVisual, email: emailVisual, chart: chartVisual };

export function flowDiagram(steps) {
  return `<ol class="flow" aria-label="Workflow">${steps.map((s) => `<li class="flow-step"><span class="flow-n">${s.n}</span><span class="flow-name">${s.name}</span></li>`).join('')}</ol>`;
}

export function aiExchange() {
  return `<div class="viz viz-chat">
  <div class="viz-bar">${sampleTag()}<span>Ask about DEMO-INV-1003</span></div>
  <div class="chat">
    <p class="msg user">Why is detention flagged on this invoice?</p>
    <p class="msg bot">The carrier billed 4 hours of detention ($260.00). The signed POD for ${'DEMO-B103'} shows arrival 08:10 and departure 11:00, which is 2 h 50 min. Contract §7.1 gives 2 free hours and bills per started hour, so the calculated charge is $65.00. The difference is $195.00.</p>
    <p class="msg user">Can you assume the driver waited longer before check-in?</p>
    <p class="msg bot">No. There is no time recorded before 08:10, so I can't assume one. If you have a gate log showing an earlier arrival, attach it and the calculation will be rerun.</p>
  </div>
  <p class="viz-note">Scripted demo exchange, not live AI output. <a href="/demo/invoices/DEMO-INV-1003/">Try it in the demo →</a></p>
</div>`;
}
