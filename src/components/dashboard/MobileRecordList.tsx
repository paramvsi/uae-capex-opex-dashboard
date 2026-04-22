import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { formatAED } from "@/lib/format"
import { PRIORITY_VARIANT, STATUS_VARIANT } from "@/lib/constants"
import type { BudgetRecord } from "@/types"

export function MobileRecordList({ rows }: { rows: BudgetRecord[] }) {
  if (rows.length === 0) {
    return (
      <div className="px-4 py-10 text-center text-sm text-muted-foreground">
        No matching records.
      </div>
    )
  }

  return (
    <ul className="flex flex-col divide-y">
      {rows.map((r) => (
        <MobileRecordItem key={r.Record_ID} record={r} />
      ))}
    </ul>
  )
}

function MobileRecordItem({ record: r }: { record: BudgetRecord }) {
  const over = r.Delta_AED > 0
  return (
    <li className="flex flex-col gap-2 px-4 py-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-medium">{r.Initiative}</div>
          <div className="truncate text-xs text-muted-foreground">
            {r.Company_Name} · {r.Region} · {r.Year} {r.Quarter}
          </div>
        </div>
        <Badge variant={r.Expense_Type === "CapEx" ? "info" : "secondary"}>
          {r.Expense_Type}
        </Badge>
      </div>
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-lg font-semibold tabular-nums">
            {formatAED(r.Actual_Budget_AED)}
          </div>
          <div
            className={cn(
              "text-xs tabular-nums",
              over
                ? "text-rose-600 dark:text-rose-400"
                : "text-emerald-600 dark:text-emerald-400"
            )}
          >
            {over ? "+" : ""}
            {formatAED(r.Delta_AED)} vs est.
          </div>
        </div>
        <div className="flex flex-wrap justify-end gap-1">
          <Badge variant={PRIORITY_VARIANT[r.Priority]}>{r.Priority}</Badge>
          <Badge variant={STATUS_VARIANT[r.Status]}>{r.Status}</Badge>
        </div>
      </div>
    </li>
  )
}
