/**
 * Standard utility helpers for LGS Internal Marketplace
 */

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

export function formatNumberCompact(num: number): string {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short'
  }).format(num);
}

export function calculateEngagement(followers: number, engagementRate: number): string {
  const interactions = (followers * (engagementRate / 100));
  return formatNumberCompact(Math.round(interactions));
}
