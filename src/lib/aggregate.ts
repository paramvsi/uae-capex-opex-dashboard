import type { BudgetRecord, GlobalFilterState, Quarter } from "@/types"

export function applyGlobalFilters(
  rows: BudgetRecord[],
  f: GlobalFilterState
): BudgetRecord[] {
  return rows.filter((r) => {
    if (f.year !== "all" && r.Year !== f.year) return false
    if (f.company !== "all" && r.Company_Name !== f.company) return false
    if (f.expenseType !== "all" && r.Expense_Type !== f.expenseType) return false
    return true
  })
}

export function applyQuarter(
  rows: BudgetRecord[],
  quarter: Quarter | "all"
): BudgetRecord[] {
  if (quarter === "all") return rows
  return rows.filter((r) => r.Quarter === quarter)
}

export interface KpiStats {
  totalEstimated: number
  totalActual: number
  delta: number
  deltaPct: number
  count: number
  initiatives: number
}

export function computeKpis(rows: BudgetRecord[]): KpiStats {
  let totalEstimated = 0
  let totalActual = 0
  const initiatives = new Set<string>()
  for (const r of rows) {
    totalEstimated += r.Estimated_Budget_AED
    totalActual += r.Actual_Budget_AED
    initiatives.add(r.Initiative)
  }
  const delta = totalActual - totalEstimated
  const deltaPct = totalEstimated === 0 ? 0 : delta / totalEstimated
  return {
    totalEstimated,
    totalActual,
    delta,
    deltaPct,
    count: rows.length,
    initiatives: initiatives.size,
  }
}

export function byExpenseType(rows: BudgetRecord[]) {
  const m = new Map<string, number>()
  for (const r of rows) {
    m.set(r.Expense_Type, (m.get(r.Expense_Type) ?? 0) + r.Actual_Budget_AED)
  }
  return Array.from(m, ([name, value]) => ({ name, value }))
}

export function byStatus(rows: BudgetRecord[]) {
  const order = ["Planned", "In Progress", "On Hold", "Completed"] as const
  const m = new Map<string, number>()
  for (const r of rows) m.set(r.Status, (m.get(r.Status) ?? 0) + 1)
  return order
    .map((name) => ({ name, value: m.get(name) ?? 0 }))
    .filter((s) => s.value > 0)
}

export interface CompanySpend {
  company: string
  estimated: number
  actual: number
}

export function bySpendPerCompany(rows: BudgetRecord[]): CompanySpend[] {
  const m = new Map<string, CompanySpend>()
  for (const r of rows) {
    const e = m.get(r.Company_Name) ?? {
      company: r.Company_Name,
      estimated: 0,
      actual: 0,
    }
    e.estimated += r.Estimated_Budget_AED
    e.actual += r.Actual_Budget_AED
    m.set(r.Company_Name, e)
  }
  return Array.from(m.values()).sort((a, b) => b.actual - a.actual)
}

export function uniqueSorted<T extends string | number>(
  rows: BudgetRecord[],
  key: keyof BudgetRecord
): T[] {
  const s = new Set<T>()
  for (const r of rows) s.add(r[key] as T)
  return Array.from(s).sort((a, b) => {
    if (typeof a === "number" && typeof b === "number") return a - b
    return String(a).localeCompare(String(b))
  })
}
