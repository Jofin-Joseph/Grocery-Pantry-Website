/**
 * Formats decimal/number values to remove trailing zeros (e.g. 4.00 -> 4, 1.50 -> 1.5)
 */
export function formatQuantity(val) {
  if (val === null || val === undefined) return '0';
  const num = typeof val === 'string' ? parseFloat(val) : val;
  if (isNaN(num)) return '0';
  return Number(num.toFixed(2)).toString();
}

/**
 * Returns dynamic contextual greeting based on local time
 */
export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning 👋';
  if (hour < 17) return 'Good afternoon 👋';
  return 'Good evening 👋';
}

/**
 * Capitalizes string
 */
export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
