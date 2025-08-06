// /constants/currencies.js

// All currency codes supported by the app
export const ALL_CURRENCIES = [
  'USD', 'EUR', 'GBP', 'JPY', 'ZAR',
  'CAD', 'CHF', 'CNY', 'SEK', 'NZD',
  'INR', 'BRL', 'MXN', 'SGD',
];

// Default subset of currencies shown initially
export const DEFAULT_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'ZAR'];

// Static conversion rates relative to USD
export const CONVERSION_RATES = {
  USD: 1,
  EUR: 0.85,
  GBP: 0.75,
  JPY: 110,
  ZAR: 18,
  CAD: 1.25,
  CHF: 0.91,
  CNY: 6.45,
  SEK: 8.70,
  NZD: 1.40,
  INR: 74,
  BRL: 5.20,
  MXN: 20,
  SGD: 1.35,
};

// Human‐readable names for each currency code
export const CURRENCY_NAMES = {
  USD: 'US Dollar',
  EUR: 'Euro',
  GBP: 'British Pound',
  JPY: 'Japanese Yen',
  ZAR: 'South African Rand',
  CAD: 'Canadian Dollar',
  CHF: 'Swiss Franc',
  CNY: 'Chinese Yuan',
  SEK: 'Swedish Krona',
  NZD: 'New Zealand Dollar',
  INR: 'Indian Rupee',
  BRL: 'Brazilian Real',
  MXN: 'Mexican Peso',
  SGD: 'Singapore Dollar',
};
// Additional metadata for each currency
export const CURRENCY_METADATA = {
  USD: { symbol: '$', decimalPlaces: 2 },
  EUR: { symbol: '€', decimalPlaces: 2 },
  GBP: { symbol: '£', decimalPlaces: 2 },
  JPY: { symbol: '¥', decimalPlaces: 0 },
  ZAR: { symbol: 'R', decimalPlaces: 2 },
  CAD: { symbol: 'C$', decimalPlaces: 2 },
  CHF: { symbol: 'CHF', decimalPlaces: 2 },
  CNY: { symbol: '¥', decimalPlaces: 2 },
  SEK: { symbol: 'kr', decimalPlaces: 2 },
  NZD: { symbol: 'NZ$', decimalPlaces: 2 },
  INR: { symbol: '₹', decimalPlaces: 2 },
  BRL: { symbol: 'R$', decimalPlaces: 2 },
  MXN: { symbol: '$', decimalPlaces: 2 },
  SGD: { symbol: 'S$', decimalPlaces: 2 },
};


// Flag emojis for each currency (based on country)
export const CURRENCY_FLAGS = {
  USD: '🇺🇸',
  EUR: '🇪🇺',
  GBP: '🇬🇧',
  JPY: '🇯🇵',
  ZAR: '🇿🇦',
  CAD: '🇨🇦',
  CHF: '🇨🇭',
  CNY: '🇨🇳',
  SEK: '🇸🇪',
  NZD: '🇳🇿',
  INR: '🇮🇳',
  BRL: '🇧🇷',
  MXN: '🇲🇽',
  SGD: '🇸🇬',
};
// Map of currency codes to their flag emojis