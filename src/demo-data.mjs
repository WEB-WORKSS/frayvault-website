// Sample data for the /demo product demonstration.
// Every carrier, shipper, ID and amount here is fictional. Nothing is a real customer or result.

export const DEMO = {
  shipper: 'Demo Shipper Co.',
  period: 'November 2026 (sample)',
  carriers: {
    NFL: { name: 'Northfield Freight Lines', mode: 'LTL', contract: 'DEMO-CTR-NFL-26' },
    CRC: { name: 'Cobalt Ridge Carriers', mode: 'Truckload', contract: 'DEMO-CTR-CRC-26' },
    HPL: { name: 'Harbor & Pine Logistics', mode: 'LTL', contract: 'DEMO-CTR-HPL-26' },
    MLT: { name: 'Meridian Lake Transport', mode: 'Truckload', contract: 'DEMO-CTR-MLT-26' },
  },
  contracts: [
    { id: 'DEMO-CTR-NFL-26', carrier: 'NFL', effective: '2026-01-01 to 2026-12-31', rules: [
      { ref: '§3.1', item: 'Linehaul, Chicago IL → Dallas TX', rule: '$842.00 flat per shipment (class 70, up to 2,500 lb)' },
      { ref: '§3.1', item: 'Linehaul, Chicago IL → Indianapolis IN', rule: '$512.00 flat per shipment' },
      { ref: '§4.2', item: 'Fuel surcharge', rule: '29.0% of linehaul when DOE diesel average is $3.70–$3.79/gal' },
      { ref: '§6.4', item: 'Liftgate', rule: '$75.00 per stop, only when requested on BOL' },
    ]},
    { id: 'DEMO-CTR-CRC-26', carrier: 'CRC', effective: '2026-03-01 to 2027-02-28', rules: [
      { ref: '§2.3', item: 'Linehaul, Atlanta GA ↔ Memphis TN', rule: '$1,380.00 per load' },
      { ref: '§2.5', item: 'Fuel surcharge', rule: '$0.52 per loaded mile (390 mi lane)' },
      { ref: '§7.1', item: 'Detention', rule: '2 hours free; then $65.00 per started hour, based on POD in/out times' },
    ]},
    { id: 'DEMO-CTR-HPL-26', carrier: 'HPL', effective: '2026-02-01 to 2027-01-31', rules: [
      { ref: '§3.2', item: 'Linehaul, Los Angeles CA → Phoenix AZ', rule: '$615.00 per shipment' },
      { ref: '§3.2', item: 'Linehaul, Los Angeles CA → Las Vegas NV', rule: '$540.00 per shipment' },
      { ref: '§4.1', item: 'Fuel surcharge', rule: '30.5% of linehaul at current diesel band' },
      { ref: '§5.6', item: 'Inside delivery', rule: '$150.00, only when requested on BOL' },
      { ref: '§5.7', item: 'Residential delivery', rule: '$95.00 when consignee is residential on BOL' },
    ]},
    { id: 'DEMO-CTR-MLT-26', carrier: 'MLT', effective: '2026-01-15 to 2027-01-14', rules: [
      { ref: '§2.1', item: 'Linehaul, Cleveland OH ↔ Pittsburgh PA', rule: '$1,115.00 per load (supersedes DEMO-CTR-MLT-25 rate of $1,240.00)' },
      { ref: '§2.4', item: 'Fuel surcharge', rule: '$0.50 per loaded mile (135 mi lane)' },
    ]},
  ],
  invoices: [
    { id: 'DEMO-INV-1001', carrier: 'NFL', pro: 'NFL-77-1001', bol: 'DEMO-B101', lane: 'Chicago IL → Dallas TX', shipDate: '2026-10-28', invoiceDate: '2026-11-03', status: 'flagged',
      lines: [
        { code: 'LH', desc: 'Linehaul', billed: 842.00, expected: 842.00, ref: '§3.1' },
        { code: 'FSC', desc: 'Fuel surcharge (billed 32.5%)', billed: 273.65, expected: 244.18, ref: '§4.2' },
        { code: 'LFT', desc: 'Liftgate at delivery', billed: 95.00, expected: 75.00, ref: '§6.4' },
      ],
      flags: [
        { id: 'F1', type: 'Fuel surcharge', amount: 29.47, title: 'Fuel surcharge above contracted percentage',
          detail: 'Invoice applies 32.5% to linehaul. For the ship-date week the DOE diesel average falls in the $3.70–$3.79 band, where the contract sets 29.0%.',
          evidence: ['Contract DEMO-CTR-NFL-26 §4.2 fuel table', 'Invoice line FSC: 32.5% × $842.00', 'DOE diesel band for week of 2026-10-26 (sample value)'] },
        { id: 'F2', type: 'Accessorial', amount: 20.00, title: 'Liftgate billed above contract rate',
          detail: 'Liftgate was requested on the BOL, so the charge is valid, but at $75.00 rather than the $95.00 billed.',
          evidence: ['BOL DEMO-B101: "Liftgate required at delivery"', 'Contract DEMO-CTR-NFL-26 §6.4: $75.00 per stop'] },
      ] },
    { id: 'DEMO-INV-1002', carrier: 'NFL', pro: 'NFL-77-0987', bol: 'DEMO-B097', lane: 'Chicago IL → Indianapolis IN', shipDate: '2026-10-14', invoiceDate: '2026-11-05', status: 'flagged',
      lines: [
        { code: 'LH', desc: 'Linehaul', billed: 512.00, expected: 512.00, ref: '§3.1' },
        { code: 'FSC', desc: 'Fuel surcharge (29.0%)', billed: 148.48, expected: 148.48, ref: '§4.2' },
      ],
      flags: [
        { id: 'F1', type: 'Duplicate', amount: 660.48, title: 'Possible duplicate of DEMO-INV-0987',
          detail: 'Same PRO number, BOL and total as DEMO-INV-0987, which was approved for payment on 2026-10-21. The rates themselves are correct; the whole invoice appears to be a re-bill.',
          evidence: ['PRO NFL-77-0987 matches prior invoice DEMO-INV-0987', 'BOL DEMO-B097 already matched to DEMO-INV-0987', 'Identical total $660.48'] },
      ] },
    { id: 'DEMO-INV-1003', carrier: 'CRC', pro: 'CRC-5520-1003', bol: 'DEMO-B103', lane: 'Atlanta GA → Memphis TN', shipDate: '2026-10-30', invoiceDate: '2026-11-06', status: 'flagged',
      lines: [
        { code: 'LH', desc: 'Linehaul', billed: 1380.00, expected: 1380.00, ref: '§2.3' },
        { code: 'FSC', desc: 'Fuel surcharge (390 mi × $0.52)', billed: 202.80, expected: 202.80, ref: '§2.5' },
        { code: 'DET', desc: 'Detention, 4 hrs × $65.00', billed: 260.00, expected: 65.00, ref: '§7.1' },
      ],
      flags: [
        { id: 'F1', type: 'Detention', amount: 195.00, title: 'Detention hours not supported by POD',
          detail: 'Signed POD shows arrival 08:10 and departure 11:00, which is 2 h 50 min on site. With 2 hours free, one started hour ($65.00) is billable, not four.',
          evidence: ['POD DEMO-B103: in 08:10 / out 11:00 (sample)', 'Contract DEMO-CTR-CRC-26 §7.1: 2 h free, $65.00 per started hour'] },
      ] },
    { id: 'DEMO-INV-1004', carrier: 'CRC', pro: 'CRC-5520-1004', bol: 'DEMO-B104', lane: 'Memphis TN → Atlanta GA', shipDate: '2026-11-02', invoiceDate: '2026-11-07', status: 'verified',
      lines: [
        { code: 'LH', desc: 'Linehaul', billed: 1380.00, expected: 1380.00, ref: '§2.3' },
        { code: 'FSC', desc: 'Fuel surcharge (390 mi × $0.52)', billed: 202.80, expected: 202.80, ref: '§2.5' },
      ],
      flags: [] },
    { id: 'DEMO-INV-1005', carrier: 'HPL', pro: 'HPL-310-1005', bol: 'DEMO-B105', lane: 'Los Angeles CA → Phoenix AZ', shipDate: '2026-11-01', invoiceDate: '2026-11-08', status: 'flagged',
      lines: [
        { code: 'LH', desc: 'Linehaul', billed: 615.00, expected: 615.00, ref: '§3.2' },
        { code: 'FSC', desc: 'Fuel surcharge (30.5%)', billed: 187.58, expected: 187.58, ref: '§4.1' },
        { code: 'IDL', desc: 'Inside delivery', billed: 150.00, expected: 0.00, ref: '§5.6' },
      ],
      flags: [
        { id: 'F1', type: 'Accessorial', amount: 150.00, title: 'Inside delivery not requested on BOL',
          detail: 'The contract allows inside delivery only when it is requested on the BOL. BOL DEMO-B105 has no special-service request and the POD notes "dock delivery".',
          evidence: ['BOL DEMO-B105: special services field empty', 'POD DEMO-B105: "Delivered to dock 3" (sample)', 'Contract DEMO-CTR-HPL-26 §5.6'] },
      ] },
    { id: 'DEMO-INV-1006', carrier: 'HPL', pro: 'HPL-310-1006', bol: 'DEMO-B106', lane: 'Los Angeles CA → Las Vegas NV', shipDate: '2026-11-03', invoiceDate: '2026-11-09', status: 'verified',
      lines: [
        { code: 'LH', desc: 'Linehaul', billed: 540.00, expected: 540.00, ref: '§3.2' },
        { code: 'FSC', desc: 'Fuel surcharge (30.5%)', billed: 164.70, expected: 164.70, ref: '§4.1' },
        { code: 'RES', desc: 'Residential delivery', billed: 95.00, expected: 95.00, ref: '§5.7' },
      ],
      flags: [] },
    { id: 'DEMO-INV-1007', carrier: 'MLT', pro: 'MLT-88-1007', bol: 'DEMO-B107', lane: 'Cleveland OH → Pittsburgh PA', shipDate: '2026-11-04', invoiceDate: '2026-11-10', status: 'flagged',
      lines: [
        { code: 'LH', desc: 'Linehaul', billed: 1240.00, expected: 1115.00, ref: '§2.1' },
        { code: 'FSC', desc: 'Fuel surcharge (135 mi × $0.50)', billed: 67.50, expected: 67.50, ref: '§2.4' },
      ],
      flags: [
        { id: 'F1', type: 'Rate mismatch', amount: 125.00, title: 'Linehaul billed at superseded rate',
          detail: 'Billed $1,240.00 matches the prior agreement DEMO-CTR-MLT-25. The current agreement, effective 2026-01-15, sets $1,115.00 for this lane.',
          evidence: ['Contract DEMO-CTR-MLT-26 §2.1 (effective 2026-01-15)', 'Superseded DEMO-CTR-MLT-25 rate $1,240.00', 'Ship date 2026-11-04 falls under the current agreement'] },
      ] },
    { id: 'DEMO-INV-1008', carrier: 'MLT', pro: 'MLT-88-1008', bol: 'DEMO-B108', lane: 'Pittsburgh PA → Cleveland OH', shipDate: '2026-11-05', invoiceDate: '2026-11-11', status: 'review',
      lines: [
        { code: 'LH', desc: 'Linehaul', billed: 1115.00, expected: 1115.00, ref: '§2.1' },
        { code: 'FSC', desc: 'Fuel surcharge (135 mi × $0.50)', billed: 67.50, expected: 67.50, ref: '§2.4' },
      ],
      lowConfidence: { field: 'Billed weight', value: '18,4?0 lb', confidence: 71, note: 'Scanned invoice; one digit is unreadable. The audit is paused until a person confirms the weight. Frayvault does not guess missing values.' },
      flags: [] },
  ],
  // Sample history for the savings dashboard (fictional).
  history: {
    months: [
      { m: 'Jul', identified: 2140.00, recovered: 1610.00 },
      { m: 'Aug', identified: 2615.40, recovered: 2050.40 },
      { m: 'Sep', identified: 1980.00, recovered: 1415.00 },
      { m: 'Oct', identified: 2410.25, recovered: 1890.25 },
    ],
    recoveredByCarrier: { NFL: 3140.10, CRC: 1905.00, HPL: 1212.40, MLT: 708.15 },
  },
};
