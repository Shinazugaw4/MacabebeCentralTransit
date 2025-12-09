/**
 * Data structure matching the 2x4 grid layout for selecting the Origin.
 * The 'value' must correspond to the 'start' field in the ROUTES data.
 * Since the user has added routes starting from 'San Gabriel (Macabebe)',
 * that location should map to its own value, not 'Macabebe CTH'.
 */
export const GRID_DESTINATIONS = [
  // Column 1
  { id: 101, name: 'Macabebe', subText: null, value: 'Macabebe CTH' },
  { id: 102, name: 'Caduang Tete', subText: '(Macabebe)', value: 'Macabebe CTH' },
  { id: 103, name: 'Apalit', subText: null, value: 'Macabebe CTH' },
  { id: 104, name: 'CDCP', subText: '(San Simon)', value: 'Macabebe CTH' },
  // Column 2
  // UPDATED: 'San Gabriel' now maps to its specific start point value
  { id: 105, name: 'San Gabriel', subText: '(Macabebe)', value: 'San Gabriel (Macabebe)' },
  { id: 106, name: 'Colgante', subText: '(Apalit)', value: 'Macabebe CTH' },
  { id: 107, name: 'Tulaoc', subText: '(San Simon)', value: 'Macabebe CTH' },
  { id: 108, name: 'San Fernando', subText: null, value: 'Macabebe CTH' },
];