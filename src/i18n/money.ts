/**
 * Menu prices are stored in hryvnias. Each language shows them in its own currency.
 * Fixed rates of the National Bank of Ukraine for 23.12.2026: hryvnias for one unit. Update them here.
 */
const uahPerUnit = { GBP: 57.6921, EUR: 48.3037, PLN: 10.9014 };

/** Removes floating point tails after adding prices up. */
export const roundMoney = (amount: number) => Math.round(amount * 100) / 100;

export function money(locale: string, currency: keyof typeof uahPerUnit) {
  const format = new Intl.NumberFormat(locale, { style: 'currency', currency });

  return {
    /** Hryvnias to the local currency, rounded to 0.10. Sums are made of converted prices, so they always add up. */
    convert: (uah: number) => Math.round((uah / uahPerUnit[currency]) * 10) / 10,
    /** Formats an amount that is already in the local currency. */
    price: (amount: number) => format.format(amount),
  };
}
