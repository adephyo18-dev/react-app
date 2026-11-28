export function formatMoney(amountCents) {
    const dollars = (amountCents / 100).toFixed(2);
    return amountCents < 0 ? `-$${Math.abs(dollars)}` : `$${dollars}`;
}
