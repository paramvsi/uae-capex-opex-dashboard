import { useDeferredValue, useEffect, useMemo, useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type Column,
  type PaginationState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useIsMobile } from "@/hooks/useIsMobile"
import { formatNumber } from "@/lib/format"
import type { BudgetRecord } from "@/types"
import { DEFAULT_HIDDEN_COLUMNS, recordColumns } from "./columns"
import { MobileRecordList } from "./MobileRecordList"

const PAGE_SIZES = [10, 25, 50, 100] as const

function columnLabel(col: Column<BudgetRecord>): string {
  const meta = col.columnDef.meta
  if (meta?.label) return meta.label
  const header = col.columnDef.header
  if (typeof header === "string") return header
  return col.id.replace(/_/g, " ")
}

function matchesSearch(r: BudgetRecord, query: string): boolean {
  if (!query) return true
  const q = query.toLowerCase()
  return (
    r.Initiative.toLowerCase().includes(q) ||
    r.Company_Name.toLowerCase().includes(q) ||
    r.Owner.toLowerCase().includes(q) ||
    r.Cost_Center.toLowerCase().includes(q) ||
    r.Department.toLowerCase().includes(q)
  )
}

export function RecordsTable({ rows }: { rows: BudgetRecord[] }) {
  const [search, setSearch] = useState("")
  const deferredSearch = useDeferredValue(search)
  const [sorting, setSorting] = useState<SortingState>([
    { id: "Delta_AED", desc: true },
  ])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
    () => ({ ...DEFAULT_HIDDEN_COLUMNS })
  )
  const isMobile = useIsMobile()

  const filtered = useMemo(() => {
    const q = deferredSearch.trim()
    if (!q) return rows
    return rows.filter((r) => matchesSearch(r, q))
  }, [rows, deferredSearch])

  useEffect(() => {
    setPagination((p) => (p.pageIndex === 0 ? p : { ...p, pageIndex: 0 }))
  }, [deferredSearch])

  const table = useReactTable({
    data: filtered,
    columns: recordColumns,
    state: { sorting, columnVisibility, pagination },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  const { pageIndex, pageSize } = pagination
  const totalRows = filtered.length
  const start = totalRows === 0 ? 0 : pageIndex * pageSize + 1
  const end = Math.min((pageIndex + 1) * pageSize, totalRows)
  const pageRows = table.getRowModel().rows
  const pageCount = Math.max(1, table.getPageCount())

  return (
    <Card>
      <CardHeader className="gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-base">Records</CardTitle>
            <p className="text-xs text-muted-foreground">
              {formatNumber(totalRows)} of {formatNumber(rows.length)} line items
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search initiative, company…"
                className="pl-8 w-full sm:w-64"
              />
            </div>
            <ColumnVisibilityMenu table={table} />
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-0 sm:px-5">
        {isMobile ? (
          <MobileRecordList rows={pageRows.map((r) => r.original)} />
        ) : (
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((hg) => (
                  <TableRow key={hg.id}>
                    {hg.headers.map((h) => {
                      const canSort = h.column.getCanSort()
                      const sorted = h.column.getIsSorted()
                      return (
                        <TableHead key={h.id}>
                          {canSort ? (
                            <button
                              onClick={h.column.getToggleSortingHandler()}
                              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                            >
                              {flexRender(h.column.columnDef.header, h.getContext())}
                              {sorted === "asc" ? (
                                <ArrowUp className="size-3" />
                              ) : sorted === "desc" ? (
                                <ArrowDown className="size-3" />
                              ) : (
                                <ArrowUpDown className="size-3 opacity-40" />
                              )}
                            </button>
                          ) : (
                            flexRender(h.column.columnDef.header, h.getContext())
                          )}
                        </TableHead>
                      )
                    })}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {pageRows.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={recordColumns.length}
                      className="h-24 text-center text-muted-foreground"
                    >
                      No matching records.
                    </TableCell>
                  </TableRow>
                ) : (
                  pageRows.map((r) => (
                    <TableRow key={r.id}>
                      {r.getVisibleCells().map((c) => (
                        <TableCell key={c.id}>
                          {flexRender(c.column.columnDef.cell, c.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}

        <PaginationBar
          start={start}
          end={end}
          total={totalRows}
          pageSize={pageSize}
          pageIndex={pageIndex}
          pageCount={pageCount}
          setPagination={setPagination}
          canPrev={table.getCanPreviousPage()}
          canNext={table.getCanNextPage()}
          onPrev={() => table.previousPage()}
          onNext={() => table.nextPage()}
        />
      </CardContent>
    </Card>
  )
}

function ColumnVisibilityMenu({
  table,
}: {
  table: ReturnType<typeof useReactTable<BudgetRecord>>
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <SlidersHorizontal className="size-3.5" />
          Columns
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {table
          .getAllLeafColumns()
          .filter((c) => c.getCanHide())
          .map((c) => (
            <DropdownMenuCheckboxItem
              key={c.id}
              checked={c.getIsVisible()}
              onCheckedChange={(v) => c.toggleVisibility(!!v)}
              onSelect={(e) => e.preventDefault()}
            >
              {columnLabel(c)}
            </DropdownMenuCheckboxItem>
          ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

interface PaginationBarProps {
  start: number
  end: number
  total: number
  pageSize: number
  pageIndex: number
  pageCount: number
  setPagination: (next: PaginationState) => void
  canPrev: boolean
  canNext: boolean
  onPrev: () => void
  onNext: () => void
}

function PaginationBar({
  start,
  end,
  total,
  pageSize,
  pageIndex,
  pageCount,
  setPagination,
  canPrev,
  canNext,
  onPrev,
  onNext,
}: PaginationBarProps) {
  return (
    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-4 sm:px-0">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>
          Showing{" "}
          <span className="font-medium text-foreground">
            {formatNumber(start)}–{formatNumber(end)}
          </span>{" "}
          of {formatNumber(total)}
        </span>
        <span>·</span>
        <span className="flex items-center gap-1.5">
          Rows
          <Select
            value={String(pageSize)}
            onValueChange={(v) =>
              setPagination({ pageIndex: 0, pageSize: Number(v) })
            }
          >
            <SelectTrigger size="sm" className="h-7">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAGE_SIZES.map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={onPrev} disabled={!canPrev}>
          <ChevronLeft className="size-3.5" />
          Prev
        </Button>
        <span className="text-xs text-muted-foreground tabular-nums">
          Page {pageIndex + 1} of {pageCount}
        </span>
        <Button variant="outline" size="sm" onClick={onNext} disabled={!canNext}>
          Next
          <ChevronRight className="size-3.5" />
        </Button>
      </div>
    </div>
  )
}
