export const fromattedCurrancy = (amount:number) => {
    return new Intl.NumberFormat("sv-SE", {
        style: "currency",
        currency: "EGY",
        minimumFractionDigits: 0
    }).format(amount)
}