import type { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { formatAED } from "@/lib/format"
import {
  APPROVAL_VARIANT,
  PRIORITY_VARIANT,
  STATUS_VARIANT,
} from "@/lib/constants"
import type { BudgetRecord } from "@/types"

const numericCell = (value: number) => (
  <div className="text-right tabular-nums">{formatAED(value)}</div>
)

export const recordColumns: ColumnDef<BudgetRecord>[] = [
  {
    accessorKey: "Initiative",
    header: "Initiative",
    meta: { label: "Initiative" },
    cell: ({ row }) => (
      <div className="font-medium">{row.original.Initiative}</div>
    ),
  },
  {
    accessorKey: "Company_Name",
    header: "Company",
    meta: { label: "Company" },
  },
  {
    accessorKey: "Business_Unit",
    header: "Business Unit",
    meta: { label: "Business Unit" },
  },
  {
    accessorKey: "Department",
    header: "Dept",
    meta: { label: "Department" },
  },
  {
    accessorKey: "Region",
    header: "Region",
    meta: { label: "Region" },
  },
  {
    accessorKey: "Cost_Center",
    header: "Cost Center",
    meta: { label: "Cost Center" },
  },
  {
    accessorKey: "Expense_Type",
    header: "Type",
    meta: { label: "Type" },
    cell: ({ row }) => (
      <Badge variant={row.original.Expense_Type === "CapEx" ? "info" : "secondary"}>
        {row.original.Expense_Type}
      </Badge>
    ),
  },
  {
    accessorKey: "Estimated_Budget_AED",
    header: () => <div className="text-right">Estimated</div>,
    meta: { label: "Estimated" },
    cell: ({ row }) => numericCell(row.original.Estimated_Budget_AED),
  },
  {
    accessorKey: "Actual_Budget_AED",
    header: () => <div className="text-right">Actual</div>,
    meta: { label: "Actual" },
    cell: ({ row }) => numericCell(row.original.Actual_Budget_AED),
  },
  {
    accessorKey: "Delta_AED",
    header: () => <div className="text-right">Δ</div>,
    meta: { label: "Variance (Δ)" },
    cell: ({ row }) => {
      const d = row.original.Delta_AED
      return (
        <div
          className={cn(
            "text-right tabular-nums font-medium",
            d > 0
              ? "text-rose-600 dark:text-rose-400"
              : d < 0
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-muted-foreground"
          )}
        >
          {d > 0 ? "+" : ""}
          {formatAED(d)}
        </div>
      )
    },
  },
  {
    accessorKey: "Year",
    header: "Year",
    meta: { label: "Year" },
    cell: ({ row }) => (
      <span className="tabular-nums">
        {row.original.Year} · {row.original.Quarter}
      </span>
    ),
  },
  {
    accessorKey: "Priority",
    header: "Priority",
    meta: { label: "Priority" },
    cell: ({ row }) => (
      <Badge variant={PRIORITY_VARIANT[row.original.Priority]}>
        {row.original.Priority}
      </Badge>
    ),
  },
  {
    accessorKey: "Status",
    header: "Status",
    meta: { label: "Status" },
    cell: ({ row }) => (
      <Badge variant={STATUS_VARIANT[row.original.Status]}>
        {row.original.Status}
      </Badge>
    ),
  },
  {
    accessorKey: "Approval_Status",
    header: "Approval",
    meta: { label: "Approval" },
    cell: ({ row }) => (
      <Badge variant={APPROVAL_VARIANT[row.original.Approval_Status]}>
        {row.original.Approval_Status}
      </Badge>
    ),
  },
  {
    accessorKey: "Owner",
    header: "Owner",
    meta: { label: "Owner" },
  },
]

export const DEFAULT_HIDDEN_COLUMNS: Record<string, boolean> = {
  Cost_Center: false,
  Department: false,
  Owner: false,
  Approval_Status: false,
  Business_Unit: false,
}
