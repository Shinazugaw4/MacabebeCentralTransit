/**
 * 💡 Routes Data (Used for fare calculation)
 * - Routes are defined by a starting point and an ending point.
 * - Fares are based on the provided distance rates.
 */
export const ROUTES = [
  // Routes starting from Macabebe CTH (ID 10-16)
  { id: 10, start: 'Macabebe CTH', end: 'San Gabriel (Macabebe)', distance: 3.5, fare: 10.67 },
  { id: 11, start: 'Macabebe CTH', end: 'Caduang Tete (Macabebe)', distance: 4.1, fare: 12.50 },
  { id: 12, start: 'Macabebe CTH', end: 'Colgante (Apalit)', distance: 5.0, fare: 15.25 },
  { id: 13, start: 'Macabebe CTH', end: 'Apalit', distance: 8.3, fare: 25.31 },
  { id: 14, start: 'Macabebe CTH', end: 'Tulaoc (San Simon)', distance: 11.3, fare: 34.46 },
  { id: 15, start: 'Macabebe CTH', end: 'CDCP (San Simon)', distance: 13.0, fare: 39.65 },
  { id: 16, start: 'Macabebe CTH', end: 'San Fernando', distance: 19.2, fare: 58.56 },

  // Routes starting from San Gabriel (Macabebe) (ID 17-23)
  { id: 17, start: 'San Gabriel (Macabebe)', end: 'Macabebe CTH', distance: 3.5, fare: 10.67 },
  { id: 18, start: 'San Gabriel (Macabebe)', end: 'Caduang Tete (Macabebe)', distance: 2.7, fare: 10.00 },
  { id: 19, start: 'San Gabriel (Macabebe)', end: 'Colgante (Apalit)', distance: 4.4, fare: 13.42 },
  { id: 20, start: 'San Gabriel (Macabebe)', end: 'Apalit', distance: 8.1, fare: 24.70 },
  { id: 21, start: 'San Gabriel (Macabebe)', end: 'Tulaoc (San Simon)', distance: 11.1, fare: 33.85 },
  { id: 22, start: 'San Gabriel (Macabebe)', end: 'CDCP (San Simon)', distance: 12.8, fare: 39.04 },
  { id: 23, start: 'San Gabriel (Macabebe)', end: 'San Fernando', distance: 19.0, fare: 57.95 },

  // Routes starting from Caduang Tete (Macabebe) (ID 24-30)
  { id: 24, start: 'Caduang Tete (Macabebe)', end: 'Macabebe CTH', distance: 4.1, fare: 12.50 },
  { id: 25, start: 'Caduang Tete (Macabebe)', end: 'San Gabriel (Macabebe)', distance: 2.7, fare: 10.00 },
  { id: 26, start: 'Caduang Tete (Macabebe)', end: 'Colgante (Apalit)', distance: 3.9, fare: 11.89 },
  { id: 27, start: 'Caduang Tete (Macabebe)', end: 'Apalit', distance: 6.0, fare: 18.30 },
  { id: 28, start: 'Caduang Tete (Macabebe)', end: 'Tulaoc (San Simon)', distance: 9.9, fare: 30.19 },
  { id: 29, start: 'Caduang Tete (Macabebe)', end: 'CDCP (San Simon)', distance: 11.6, fare: 35.38 },
  { id: 30, start: 'Caduang Tete (Macabebe)', end: 'San Fernando', distance: 17.1, fare: 52.15 },

  // Routes starting from Colgante (Apalit) (ID 31-37)
  { id: 31, start: 'Colgante (Apalit)', end: 'Macabebe CTH', distance: 5.0, fare: 15.25 },
  { id: 32, start: 'Colgante (Apalit)', end: 'San Gabriel (Macabebe)', distance: 4.4, fare: 13.42 },
  { id: 33, start: 'Colgante (Apalit)', end: 'Caduang Tete (Macabebe)', distance: 3.9, fare: 11.89 },
  { id: 34, start: 'Colgante (Apalit)', end: 'Apalit', distance: 3.7, fare: 11.28 },
  { id: 35, start: 'Colgante (Apalit)', end: 'Tulaoc (San Simon)', distance: 6.7, fare: 20.43 },
  { id: 36, start: 'Colgante (Apalit)', end: 'CDCP (San Simon)', distance: 8.4, fare: 25.62 },
  { id: 37, start: 'Colgante (Apalit)', end: 'San Fernando', distance: 14.7, fare: 44.83 },

  // Routes starting from Apalit (ID 38-44)
  { id: 38, start: 'Apalit', end: 'Macabebe CTH', distance: 8.3, fare: 25.31 },
  { id: 39, start: 'Apalit', end: 'San Gabriel (Macabebe)', distance: 8.1, fare: 24.70 },
  { id: 40, start: 'Apalit', end: 'Caduang Tete (Macabebe)', distance: 6.0, fare: 18.30 },
  { id: 41, start: 'Apalit', end: 'Colgante (Apalit)', distance: 3.7, fare: 11.28 },
  { id: 42, start: 'Apalit', end: 'Tulaoc (San Simon)', distance: 3.6, fare: 10.98 },
  { id: 43, start: 'Apalit', end: 'CDCP (San Simon)', distance: 5.2, fare: 15.86 },
  { id: 44, start: 'Apalit', end: 'San Fernando', distance: 12.5, fare: 38.12 },

  // Routes starting from Tulaoc (San Simon) (ID 45-51)
  { id: 45, start: 'Tulaoc (San Simon)', end: 'Macabebe CTH', distance: 11.3, fare: 34.46 },
  { id: 46, start: 'Tulaoc (San Simon)', end: 'San Gabriel (Macabebe)', distance: 11.1, fare: 33.85 },
  { id: 47, start: 'Tulaoc (San Simon)', end: 'Caduang Tete (Macabebe)', distance: 9.9, fare: 30.19 },
  { id: 48, start: 'Tulaoc (San Simon)', end: 'Colgante (Apalit)', distance: 6.7, fare: 20.43 },
  { id: 49, start: 'Tulaoc (San Simon)', end: 'Apalit', distance: 3.6, fare: 10.98 },
  { id: 50, start: 'Tulaoc (San Simon)', end: 'CDCP (San Simon)', distance: 1.7, fare: 10.00 },
  { id: 51, start: 'Tulaoc (San Simon)', end: 'San Fernando', distance: 8.3, fare: 25.31 },

  // Routes starting from CDCP (San Simon) (ID 52-58) - NEWLY ADDED
  { id: 52, start: 'CDCP (San Simon)', end: 'Macabebe CTH', distance: 13.0, fare: 39.65 },
  { id: 53, start: 'CDCP (San Simon)', end: 'San Gabriel (Macabebe)', distance: 12.8, fare: 39.04 },
  { id: 54, start: 'CDCP (San Simon)', end: 'Caduang Tete (Macabebe)', distance: 11.6, fare: 35.38 },
  { id: 55, start: 'CDCP (San Simon)', end: 'Colgante (Apalit)', distance: 8.4, fare: 25.62 },
  { id: 56, start: 'CDCP (San Simon)', end: 'Apalit', distance: 5.2, fare: 15.86 },
  { id: 57, start: 'CDCP (San Simon)', end: 'Tulaoc (San Simon)', distance: 1.7, fare: 10.00 },
  { id: 58, start: 'CDCP (San Simon)', end: 'San Fernando', distance: 7.5, fare: 21.50 },

  // Routes starting from San Fernando (ID 59-65) - NEWLY ADDED
  { id: 59, start: 'San Fernando', end: 'Macabebe CTH', distance: 19.2, fare: 58.56 },
  { id: 60, start: 'San Fernando', end: 'San Gabriel (Macabebe)', distance: 19.0, fare: 57.95 },
  { id: 61, start: 'San Fernando', end: 'Caduang Tete (Macabebe)', distance: 17.1, fare: 52.15 },
  { id: 62, start: 'San Fernando', end: 'Colgante (Apalit)', distance: 14.7, fare: 44.83 },
  { id: 63, start: 'San Fernando', end: 'Apalit', distance: 12.5, fare: 38.12 },
  { id: 64, start: 'San Fernando', end: 'Tulaoc (San Simon)', distance: 8.3, fare: 25.31 },
  { id: 65, start: 'San Fernando', end: 'CDCP (San Simon)', distance: 7.5, fare: 21.50 },
];

export const DISCOUNT_RATE = 0.10; // 10%

export const formatCurrency = (amount) => {
  // Formats currency to Philippine Peso (PHP)
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
  }).format(amount);
};