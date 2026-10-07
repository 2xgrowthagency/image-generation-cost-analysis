export const routes = {
  balanced: { name: 'Balanced: 70% Seedream 4.5 · 20% Nano Banana 2 1K · 10% Pro 2K', rate: 0.7 * 0.04 + 0.2 * 0.0672 + 0.1 * 0.1344 },
  seedream: { name: 'Seedream 4.5 · 1K–4K', rate: 0.04 },
  lite: { name: 'Seedream 5.0 Lite · 2K–4K', rate: 0.035 },
  flash: { name: 'Seedream 5.0 Flash · 1K–2K', rate: 0.018 },
  banana1k: { name: 'Nano Banana 2 · 1K', rate: 0.0672 },
  banana2k: { name: 'Nano Banana 2 · 2K', rate: 0.1008 },
  pro: { name: 'Nano Banana Pro · 1K/2K', rate: 0.1344 },
  pro4k: { name: 'Nano Banana Pro · 4K', rate: 0.24 },
};

export const defaults = {
  assets: 2500, hfAttempts: 2, apiAttempts: 2, hfCredits: 2,
  creditPrice: 0.05, freeAttempts: 0, spareCredits: 0, route: 'balanced',
  allowance: 0.001, fee: 5.5, hosting: 25, maintenance: 100,
  build: 2400, retainedPlan: 129,
};

export function calculate(s) {
  const hfGenerations = s.assets * s.hfAttempts;
  const apiGenerations = s.assets * s.apiAttempts;
  const paidHfGenerations = Math.max(0, hfGenerations - s.freeAttempts);
  const creditDemand = paidHfGenerations * s.hfCredits;
  const overflowCredits = Math.max(0, creditDemand - s.spareCredits);
  const hfCash = overflowCredits * s.creditPrice;
  const apiBase = apiGenerations * (routes[s.route].rate + s.allowance);
  // Assumes one monthly credit purchase. Fees apply to credits bought, not again to inference.
  const purchaseFee = apiBase > 0 ? Math.max(0.8, apiBase * s.fee / 100) : 0;
  const apiCash = apiBase + purchaseFee;
  const overhead = s.hosting + s.maintenance;
  const grossSaving = hfCash - apiCash;
  const netSaving = grossSaving - overhead;
  return {
    hfGenerations, apiGenerations, creditDemand, overflowCredits, hfCash,
    apiBase, purchaseFee, apiCash, overhead, grossSaving, netSaving,
    grossPercent: hfCash > 0 ? grossSaving / hfCash * 100 : null,
    netPercent: hfCash > 0 ? netSaving / hfCash * 100 : null,
    payback: netSaving > 0 ? s.build / netSaving : null,
    firstYear: 12 * netSaving - s.build,
    hfTotal: s.retainedPlan + hfCash,
    hybridTotal: s.retainedPlan + apiCash + overhead,
  };
}
