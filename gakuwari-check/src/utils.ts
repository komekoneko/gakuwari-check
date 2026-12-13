import type { Currency } from "./types"

const formatPrice = ( price: number, currency: Currency): string => {
    return(
       new Intl.NumberFormat("ja-JP", { style: "currency", currency: currency, maximumFractionDigits: 0}).format(price)
    )
}

export default formatPrice;