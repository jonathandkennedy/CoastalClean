// Estimator ranges. Kept inside the brief's local market data: small $85–120, typical $120–220, large/steep $220–350+,
// solar $150–300+. Change freely; the client script reads these via a data attribute.
export const estimate = {
  gutter: {
    '1': { light: [85, 140], heavy: [120, 180] },
    '2': { light: [140, 220], heavy: [180, 260] },
    '3': { light: [220, 300], heavy: [260, 350] },
  },
  solar: { s: [150, 200], m: [200, 260], l: [260, 300] },
} as const;
