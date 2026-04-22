export type ExpenseType = "CapEx" | "OpEx"
export type Priority = "High" | "Medium" | "Low"
export type Status = "Planned" | "In Progress" | "On Hold" | "Completed"
export type ApprovalStatus = "Approved" | "Pending" | "Rejected"
export type Quarter = "Q1" | "Q2" | "Q3" | "Q4"

export interface BudgetRecord {
  Record_ID: string
  Company_Name: string
  Business_Unit: string
  Department: string
  Cost_Center: string
  Region: string
  Expense_Type: ExpenseType
  Initiative: string
  Estimated_Budget_AED: number
  Actual_Budget_AED: number
  Delta_AED: number
  Year: number
  Quarter: Quarter
  Priority: Priority
  Status: Status
  Approval_Status: ApprovalStatus
  Owner: string
}

export interface GlobalFilterState {
  year: number | "all"
  company: string | "all"
  expenseType: ExpenseType | "all"
}

export const EMPTY_GLOBAL_FILTERS: GlobalFilterState = {
  year: "all",
  company: "all",
  expenseType: "all",
}

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends unknown, TValue> {
    label?: string
  }
}
