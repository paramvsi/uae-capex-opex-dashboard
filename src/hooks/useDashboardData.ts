import { useEffect, useState } from "react"
import type { BudgetRecord } from "@/types"
import { loadDashboardCsv } from "@/lib/csv"

export type DataStatus = "loading" | "ready" | "error"

export function useDashboardData() {
  const [rows, setRows] = useState<BudgetRecord[]>([])
  const [status, setStatus] = useState<DataStatus>("loading")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    loadDashboardCsv()
      .then((r) => {
        if (cancelled) return
        setRows(r)
        setStatus("ready")
      })
      .catch((e: Error) => {
        if (cancelled) return
        setError(e.message)
        setStatus("error")
      })
    return () => {
      cancelled = true
    }
  }, [])

  return { rows, status, error }
}
