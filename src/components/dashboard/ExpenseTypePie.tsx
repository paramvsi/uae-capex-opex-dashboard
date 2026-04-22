import { useMemo } from "react"
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { byExpenseType } from "@/lib/aggregate"
import { CHART_TOOLTIP_STYLE, PIE_COLORS } from "@/lib/constants"
import { formatAEDCompact } from "@/lib/format"
import type { BudgetRecord } from "@/types"

export function ExpenseTypePie({ rows }: { rows: BudgetRecord[] }) {
  const data = useMemo(() => byExpenseType(rows), [rows])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">CapEx vs OpEx</CardTitle>
        <CardDescription>Share of actual spend</CardDescription>
      </CardHeader>
      <CardContent className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              cursor={{ fill: "var(--muted)" }}
              contentStyle={CHART_TOOLTIP_STYLE}
              formatter={(v) => formatAEDCompact(Number(v))}
            />
            <Legend
              verticalAlign="bottom"
              height={24}
              iconType="circle"
              wrapperStyle={{ fontSize: 12 }}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              stroke="var(--background)"
              strokeWidth={2}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
