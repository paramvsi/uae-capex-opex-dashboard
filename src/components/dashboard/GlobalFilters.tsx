import { useMemo } from "react"
import { RotateCcw } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import type { BudgetRecord, GlobalFilterState } from "@/types"
import { EMPTY_GLOBAL_FILTERS } from "@/types"

interface Props {
  rows: BudgetRecord[]
  value: GlobalFilterState
  onChange: (next: GlobalFilterState) => void
}

export function GlobalFilters({ rows, value, onChange }: Props) {
  const years = useMemo(() => {
    const s = new Set<number>()
    for (const r of rows) s.add(r.Year)
    return Array.from(s).sort((a, b) => a - b)
  }, [rows])

  const companies = useMemo(() => {
    const s = new Set<string>()
    for (const r of rows) s.add(r.Company_Name)
    return Array.from(s).sort()
  }, [rows])

  const dirty =
    value.year !== "all" || value.company !== "all" || value.expenseType !== "all"

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select
        value={String(value.year)}
        onValueChange={(v) =>
          onChange({ ...value, year: v === "all" ? "all" : Number(v) })
        }
      >
        <SelectTrigger className="w-[130px]">
          <SelectValue placeholder="Year" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All years</SelectItem>
          {years.map((y) => (
            <SelectItem key={y} value={String(y)}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={value.company}
        onValueChange={(v) => onChange({ ...value, company: v })}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Company" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All companies</SelectItem>
          {companies.map((c) => (
            <SelectItem key={c} value={c}>
              {c}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={value.expenseType}
        onValueChange={(v) =>
          onChange({ ...value, expenseType: v as GlobalFilterState["expenseType"] })
        }
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">CapEx & OpEx</SelectItem>
          <SelectItem value="CapEx">CapEx</SelectItem>
          <SelectItem value="OpEx">OpEx</SelectItem>
        </SelectContent>
      </Select>

      {dirty && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onChange(EMPTY_GLOBAL_FILTERS)}
        >
          <RotateCcw className="size-3.5" />
          Reset
        </Button>
      )}
    </div>
  )
}
