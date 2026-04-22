import type { CSSProperties } from "react"
import type {
  ApprovalStatus,
  Priority,
  Quarter,
  Status,
} from "@/types"

export const QUARTERS: readonly Quarter[] = ["Q1", "Q2", "Q3", "Q4"] as const

export const STATUS_ORDER: readonly Status[] = [
  "Planned",
  "In Progress",
  "On Hold",
  "Completed",
] as const

export const PIE_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
] as const

export type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "success"
  | "warning"
  | "info"
  | "danger"

export const PRIORITY_VARIANT: Record<Priority, BadgeVariant> = {
  High: "danger",
  Medium: "warning",
  Low: "info",
}

export const STATUS_VARIANT: Record<Status, BadgeVariant> = {
  Completed: "success",
  "In Progress": "info",
  "On Hold": "warning",
  Planned: "secondary",
}

export const APPROVAL_VARIANT: Record<ApprovalStatus, BadgeVariant> = {
  Approved: "success",
  Pending: "warning",
  Rejected: "danger",
}

export const CHART_TOOLTIP_STYLE: CSSProperties = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 8,
  color: "var(--popover-foreground)",
  fontSize: 12,
  padding: "8px 10px",
  boxShadow: "0 4px 12px rgb(0 0 0 / 0.08)",
}
