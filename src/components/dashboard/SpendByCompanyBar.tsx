import { useMemo } from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { bySpendPerCompany } from "@/lib/aggregate"
import { CHART_TOOLTIP_STYLE } from "@/lib/constants"
import { formatAEDCompact } from "@/lib/format"
import type { BudgetRecord } from "@/types"

const truncate = (v: string, max = 10) =>
  v.length > max ? `${v.slice(0, max)}…` : v

export function SpendByCompanyBar({
  rows,
  className,
}: {
  rows: BudgetRecord[]
  className?: string
}) {
  const data = useMemo(() => bySpendPerCompany(rows), [rows])

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-sm">Spend by company</CardTitle>
        <CardDescription>Estimated vs actual, AED</CardDescription>
      </CardHeader>
      <CardContent className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--border)"
              vertical={false}
            />
            <XAxis
              dataKey="company"
              stroke="var(--muted-foreground)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              interval={0}
              tickFormatter={(v: string) => truncate(v)}
            />
            <YAxis
              stroke="var(--muted-foreground)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) =>
                formatAEDCompact(v).replace("AED ", "")
              }
              width={55}
            />
            <Tooltip
              cursor={{ fill: "var(--muted)" }}
              contentStyle={CHART_TOOLTIP_STYLE}
              formatter={(v) => formatAEDCompact(Number(v))}
              labelStyle={{ color: "var(--foreground)" }}
            />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            <Bar
              dataKey="estimated"
              name="Estimated"
              fill="var(--chart-2)"
              radius={[6, 6, 0, 0]}
            />
            <Bar
              dataKey="actual"
              name="Actual"
              fill="var(--chart-1)"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
