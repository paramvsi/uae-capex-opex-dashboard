import { ArrowDownRight, ArrowUpRight, Banknote, Target, TrendingUp, Layers } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { formatAEDCompact, formatNumber, formatSignedPct } from "@/lib/format"
import type { KpiStats } from "@/lib/aggregate"
import { cn } from "@/lib/utils"

function Tile({
  label,
  value,
  sub,
  icon: Icon,
  tone = "neutral",
}: {
  label: string
  value: string
  sub?: React.ReactNode
  icon: React.ComponentType<{ className?: string }>
  tone?: "neutral" | "positive" | "negative"
}) {
  return (
    <Card className="relative overflow-hidden">
      <CardContent className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </span>
          <span className="text-2xl sm:text-3xl font-semibold tabular-nums tracking-tight">
            {value}
          </span>
          {sub && <span className="text-xs text-muted-foreground">{sub}</span>}
        </div>
        <div
          className={cn(
            "flex size-10 items-center justify-center rounded-xl shrink-0",
            tone === "positive" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
            tone === "negative" && "bg-rose-500/10 text-rose-600 dark:text-rose-400",
            tone === "neutral" && "bg-primary/10 text-primary"
          )}
        >
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  )
}

export function KpiCards({ stats }: { stats: KpiStats }) {
  const overBudget = stats.delta > 0
  const deltaTone = overBudget ? "negative" : "positive"
  const DeltaIcon = overBudget ? ArrowUpRight : ArrowDownRight

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Tile
        label="Total Estimated"
        value={formatAEDCompact(stats.totalEstimated)}
        sub={`${formatNumber(stats.count)} records`}
        icon={Target}
      />
      <Tile
        label="Total Actual"
        value={formatAEDCompact(stats.totalActual)}
        sub={`${stats.initiatives} initiatives`}
        icon={Banknote}
      />
      <Tile
        label="Variance"
        value={`${overBudget ? "+" : "−"}${formatAEDCompact(Math.abs(stats.delta))}`}
        sub={
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium",
              overBudget
                ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
            )}
          >
            <DeltaIcon className="size-3" />
            {formatSignedPct(stats.deltaPct)} vs. estimate
          </span>
        }
        icon={TrendingUp}
        tone={deltaTone}
      />
      <Tile
        label="Active Initiatives"
        value={String(stats.initiatives)}
        sub={`across ${stats.count} line items`}
        icon={Layers}
      />
    </div>
  )
}
