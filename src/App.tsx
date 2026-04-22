import { useMemo, useState } from "react"
import { useDashboardData } from "@/hooks/useDashboardData"
import { applyGlobalFilters, applyQuarter, computeKpis } from "@/lib/aggregate"
import { EMPTY_GLOBAL_FILTERS, type GlobalFilterState, type Quarter } from "@/types"
import { Header } from "@/components/dashboard/Header"
import { GlobalFilters } from "@/components/dashboard/GlobalFilters"
import { KpiCards } from "@/components/dashboard/KpiCards"
import { ChartsRow } from "@/components/dashboard/ChartsRow"
import { RecordsTable } from "@/components/dashboard/RecordsTable"
import { Skeleton } from "@/components/ui/skeleton"

function App() {
  const { rows, status, error } = useDashboardData()
  const [filters, setFilters] = useState<GlobalFilterState>(EMPTY_GLOBAL_FILTERS)
  const [quarter, setQuarter] = useState<Quarter | "all">("all")

  const globallyFiltered = useMemo(
    () => applyGlobalFilters(rows, filters),
    [rows, filters]
  )
  const kpiStats = useMemo(() => computeKpis(globallyFiltered), [globallyFiltered])
  const chartRows = useMemo(
    () => applyQuarter(globallyFiltered, quarter),
    [globallyFiltered, quarter]
  )

  return (
    <div className="min-h-svh bg-background">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Header />

        {status === "error" && (
          <div className="rounded-md border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
            Failed to load dashboard data: {error}
          </div>
        )}

        {status === "loading" ? (
          <LoadingState />
        ) : (
          <>
            <GlobalFilters rows={rows} value={filters} onChange={setFilters} />
            <KpiCards stats={kpiStats} />
            <ChartsRow
              rows={chartRows}
              quarter={quarter}
              onQuarterChange={setQuarter}
            />
            <RecordsTable rows={globallyFiltered} />
          </>
        )}

        <footer className="pt-4 text-center text-xs text-muted-foreground">
          Data source: <code className="font-mono">uae_capex_opex_dashboard.csv</code> ·
          Built with React 19, Tailwind 4, shadcn/ui, Recharts.
        </footer>
      </div>
    </div>
  )
}

function LoadingState() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-2">
        <Skeleton className="h-9 w-32" />
        <Skeleton className="h-9 w-40" />
        <Skeleton className="h-9 w-32" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 w-full rounded-2xl" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-72 w-full rounded-2xl" />
        ))}
      </div>
      <Skeleton className="h-96 w-full rounded-2xl" />
    </div>
  )
}

export default App
