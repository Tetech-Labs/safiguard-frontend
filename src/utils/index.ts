import { format, formatDistanceToNow } from 'date-fns';
import type { CoverageType } from '../types';

/**
 * Truncate a Stellar public key for display.
 * Example: GABCD...WXYZ
 */
export const truncateAddress = (address: string, startChars = 4, endChars = 4): string => {
  if (!address) return '';
  if (address.length <= startChars + endChars) return address;
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
};

/**
 * Convert stroops (1/10,000,000 XLM) to XLM.
 */
export const stroopsToXLM = (stroops: number | string): number => {
  return Number(stroops) / 10_000_000;
};

/**
 * Convert XLM to stroops.
 */
export const xlmToStroops = (xlm: number | string): number => {
  return Math.floor(Number(xlm) * 10_000_000);
};

/**
 * Format a number as currency (USD by default).
 */
export const formatCurrency = (
  amount: number,
  currency = 'USD',
  locale = 'en-US',
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Format XLM amount with symbol.
 */
export const formatXLM = (amount: number, decimals = 2): string => {
  return `${amount.toFixed(decimals)} XLM`;
};

/**
 * Calculate payout multiplier based on deviation from trigger threshold.
 * Returns a value between 0 and 1 representing payout percentage.
 */
export const payoutMultiplier = (
  currentValue: number,
  triggerThreshold: number,
  maxDeviation: number,
): number => {
  if (currentValue >= triggerThreshold) return 0;
  const deviation = triggerThreshold - currentValue;
  const ratio = Math.min(deviation / maxDeviation, 1);
  return Math.round(ratio * 100) / 100;
};

/**
 * Determine drought severity level based on rainfall deficit.
 * @param rainfallMm - Current rainfall in millimeters
 * @param expectedMm - Expected/normal rainfall in millimeters
 * @returns Severity level string
 */
export const droughtSeverity = (
  rainfallMm: number,
  expectedMm: number,
): 'none' | 'mild' | 'moderate' | 'severe' | 'extreme' => {
  if (expectedMm === 0) return 'none';
  const deficit = 1 - rainfallMm / expectedMm;

  if (deficit <= 0.1) return 'none';
  if (deficit <= 0.25) return 'mild';
  if (deficit <= 0.5) return 'moderate';
  if (deficit <= 0.75) return 'severe';
  return 'extreme';
};

/**
 * Validate a Stellar public key format.
 */
export const isValidPublicKey = (key: string): boolean => {
  if (!key || typeof key !== 'string') return false;
  return /^G[A-Z2-7]{55}$/.test(key);
};

/**
 * Format a date string for display.
 */
export const formatDate = (dateStr: string, pattern = 'MMM d, yyyy'): string => {
  try {
    return format(new Date(dateStr), pattern);
  } catch {
    return dateStr;
  }
};

/**
 * Format a date as relative time (e.g., "2 hours ago").
 */
export const formatRelativeTime = (dateStr: string): string => {
  try {
    return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
  } catch {
    return dateStr;
  }
};

/**
 * Get color for coverage type.
 */
export const coverageTypeColor = (type: CoverageType): string => {
  const colors: Record<CoverageType, string> = {
    drought: '#FF6F00',
    flood: '#0277BD',
    excess_rain: '#01579B',
    temperature: '#D32F2F',
    wind: '#7B1FA2',
  };
  return colors[type] || '#757575';
};

/**
 * Get human-readable label for coverage type.
 */
export const coverageTypeLabel = (type: CoverageType): string => {
  const labels: Record<CoverageType, string> = {
    drought: 'Drought',
    flood: 'Flood',
    excess_rain: 'Excess Rainfall',
    temperature: 'Extreme Temperature',
    wind: 'High Wind',
  };
  return labels[type] || type;
};

/**
 * Format large numbers with abbreviations (1K, 1M, etc.).
 */
export const formatCompactNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(num);
};

/**
 * Clamp a number between min and max values.
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Generate a deterministic color from a string (for avatars, etc.).
 */
export const stringToColor = (str: string): string => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = hash % 360;
  return `hsl(${hue}, 60%, 45%)`;
};
