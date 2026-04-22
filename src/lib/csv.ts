import Papa from "papaparse"
import type { BudgetRecord } from "@/types"
import csvUrl from "../../data/uae_capex_opex_dashboard.csv?url"

const toNum = (v: unknown): number => {
  if (typeof v === "number") return v
  if (typeof v === "string") {
    const n = Number(v.trim())
    return Number.isFinite(n) ? n : 0
  }
  return 0
}

const toStr = (v: unknown): string => (v == null ? "" : String(v).trim())

export async function loadDashboardCsv(): Promise<BudgetRecord[]> {
  const res = await fetch(csvUrl)
  if (!res.ok) throw new Error(`Failed to load CSV: ${res.status}`)
  const text = await res.text()
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, unknown>>(text, {
      header: true,
      skipEmptyLines: true,
      complete: (r) => {
        try {
          const rows = r.data.map((row): BudgetRecord => ({
            Record_ID: toStr(row.Record_ID),
            Company_Name: toStr(row.Company_Name),
            Business_Unit: toStr(row.Business_Unit),
            Department: toStr(row.Department),
            Cost_Center: toStr(row.Cost_Center),
            Region: toStr(row.Region),
            Expense_Type: toStr(row.Expense_Type) as BudgetRecord["Expense_Type"],
            Initiative: toStr(row.Initiative),
            Estimated_Budget_AED: toNum(row.Estimated_Budget_AED),
            Actual_Budget_AED: toNum(row.Actual_Budget_AED),
            Delta_AED: toNum(row.Delta_AED),
            Year: toNum(row.Year),
            Quarter: toStr(row.Quarter) as BudgetRecord["Quarter"],
            Priority: toStr(row.Priority) as BudgetRecord["Priority"],
            Status: toStr(row.Status) as BudgetRecord["Status"],
            Approval_Status: toStr(row.Approval_Status) as BudgetRecord["Approval_Status"],
            Owner: toStr(row.Owner),
          }))
          resolve(rows)
        } catch (e) {
          reject(e as Error)
        }
      },
      error: (err: Error) => reject(err),
    })
  })
}
