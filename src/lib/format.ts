const aed = new Intl.NumberFormat("en-AE", {
  style: "currency",
  currency: "AED",
  maximumFractionDigits: 0,
})

const compact = new Intl.NumberFormat("en-AE", {
  notation: "compact",
  maximumFractionDigits: 1,
})

const num = new Intl.NumberFormat("en-AE")

const pct = new Intl.NumberFormat("en-AE", {
  style: "percent",
  maximumFractionDigits: 1,
})

export const formatAED = (v: number) => aed.format(v).replace("AED", "AED ").replace(/\s+/g, " ")
export const formatAEDCompact = (v: number) =>
  `AED ${compact.format(v)}`
export const formatNumber = (v: number) => num.format(v)
export const formatPct = (v: number) => pct.format(v)
export const formatSignedPct = (v: number) =>
  `${v >= 0 ? "+" : ""}${pct.format(v)}`
