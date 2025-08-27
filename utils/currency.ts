
const CONVERSION_RATE_EUR_TO_FCFA = 656;

/**
 * Converts a price from EUR to FCFA and formats it as a string based on locale.
 * @param priceInEur The price in Euros.
 * @param locale The locale string (e.g., 'fr-FR', 'en-US').
 * @returns A formatted string e.g., "19 680 FCFA".
 */
export const formatPrice = (priceInEur: number, locale: string = 'fr-FR'): string => {
  const priceInFcfa = Math.round(priceInEur * CONVERSION_RATE_EUR_TO_FCFA);
  // Use locale for space/comma as a thousand separator.
  return `${priceInFcfa.toLocaleString(locale)} FCFA`;
};
