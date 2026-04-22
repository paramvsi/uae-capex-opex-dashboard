import { useEffect, useState } from "react"
import { Moon, Sun, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [dark, setDark] = useState<boolean>(() =>
    typeof window !== "undefined" &&
    (localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches))
  )

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    localStorage.setItem("theme", dark ? "dark" : "light")
  }, [dark])

  return (
    <header className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Sparkles className="size-5" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
            UAE CapEx / OpEx Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Budget performance across 5 UAE conglomerates · FY 2023 – 2026
          </p>
        </div>
      </div>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setDark((d) => !d)}
        aria-label="Toggle theme"
        className="self-end sm:self-auto"
      >
        {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>
    </header>
  )
}
