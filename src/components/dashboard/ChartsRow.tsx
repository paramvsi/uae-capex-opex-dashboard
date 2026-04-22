import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { QUARTERS } from "@/lib/constants"
import type { BudgetRecord, Quarter } from "@/types"
import { ExpenseTypePie } from "./ExpenseTypePie"
import { SpendByCompanyBar } from "./SpendByCompanyBar"
import { StatusPie } from "./StatusPie"

interface ChartsRowProps {
  rows: BudgetRecord[]
  quarter: Quarter | "all"
  onQuarterChange: (q: Quarter | "all") => void
}

export function ChartsRow({ rows, quarter, onQuarterChange }: ChartsRowProps) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold tracking-tight">
            Performance breakdown
          </h2>
          <p className="text-xs text-muted-foreground">
            Filter by quarter to see how spend shifts over the year.
          </p>
        </div>
        <ToggleGroup
          type="single"
          value={quarter}
          onValueChange={(v) => v && onQuarterChange(v as Quarter | "all")}
          className="self-start sm:self-auto"
        >
          <ToggleGroupItem value="all" aria-label="All quarters">
            All
          </ToggleGroupItem>
          {QUARTERS.map((q) => (
            <ToggleGroupItem key={q} value={q}>
              {q}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        <ExpenseTypePie rows={rows} />
        <StatusPie rows={rows} />
        <SpendByCompanyBar rows={rows} className="md:col-span-2 xl:col-span-1" />
      </div>
    </section>
  )
}
