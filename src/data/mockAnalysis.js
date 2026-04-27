// Face2Fit — Mock Analysis Data
// Simulates Claude AI skin tone analysis results

export const mockAnalysisResult = {
  season: 'Deep Winter',
  seasonDescription:
    'Deep Winters have rich, dark coloring with cool undertones. Your natural contrast between skin, hair, and eyes is striking. You shine brightest in bold, saturated colors with cool blue or blue-red bases.',
  undertone: {
    value: 'Cool',
    position: 78, // 0 = warm, 100 = cool
  },
  contrast: {
    value: 'High',
    position: 85, // 0 = low, 100 = high
  },
  bestColors: [
    { hex: '#0D1B2A', name: 'Navy Abyss' },
    { hex: '#C1121F', name: 'True Red' },
    { hex: '#E0FBFC', name: 'Ice White' },
    { hex: '#6A0572', name: 'Deep Plum' },
  ],
  swatches: [
    { hex: '#0D1B2A', name: 'Navy', quality: 'best' },
    { hex: '#C1121F', name: 'True Red', quality: 'best' },
    { hex: '#6A0572', name: 'Deep Plum', quality: 'good' },
    { hex: '#E0FBFC', name: 'Ice White', quality: 'good' },
    { hex: '#1B4332', name: 'Forest', quality: 'ok' },
    { hex: '#5C677D', name: 'Cool Gray', quality: 'ok' },
    { hex: '#F4A261', name: 'Sandy Gold', quality: 'avoid' },
    { hex: '#E9C46A', name: 'Warm Yellow', quality: 'avoid' },
  ],
};

// All 12 seasons for future use
export const allSeasons = [
  'Light Spring',
  'True Spring',
  'Bright Spring',
  'Light Summer',
  'True Summer',
  'Soft Summer',
  'Deep Autumn',
  'True Autumn',
  'Soft Autumn',
  'Deep Winter',
  'True Winter',
  'Bright Winter',
];
