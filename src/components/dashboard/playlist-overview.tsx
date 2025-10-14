import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  CalendarClock,
  CheckCircle2,
  HardDriveDownload,
  MonitorDown,
  PlayCircle,
} from "lucide-react"

type PlaylistOverviewProps = {
  totals: {
    playlists: number
    syncedVideos: number
    pendingVideos: number
    storageUsed: string
  }
  nextSync?: string
  lastGlobalSync?: string
  syncStatus: "idle" | "syncing" | "paused"
  onOpenQuickActions: () => void
}

const overviewItems = (
  totals: PlaylistOverviewProps["totals"],
  lastGlobalSync?: string,
  nextSync?: string,
) => [
  {
    label: "Active playlists",
    value: totals.playlists,
    icon: PlayCircle,
    description: "Playlists tracked in real time.",
  },
  {
    label: "Videos synced",
    value: totals.syncedVideos,
    icon: CheckCircle2,
    description: lastGlobalSync
      ? `Last global sync ${lastGlobalSync}`
      : "Waiting for the first sync.",
  },
  {
    label: "Queue pending",
    value: totals.pendingVideos,
    icon: HardDriveDownload,
    description: nextSync ? `Next sync ${nextSync}` : "No pending jobs.",
  },
  {
    label: "Storage used",
    value: totals.storageUsed,
    icon: MonitorDown,
    description: "Based on locally stored videos.",
  },
]

export function PlaylistOverview({
  totals,
  nextSync,
  lastGlobalSync,
  syncStatus,
  onOpenQuickActions,
}: PlaylistOverviewProps) {
  const data = overviewItems(totals, lastGlobalSync, nextSync)
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {data.map((item) => (
          <Card key={item.label} className="border-border/40 bg-muted/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                {item.label}
              </CardTitle>
              <div className="bg-primary/10 text-primary rounded-full p-2">
                <item.icon className="size-4" />
              </div>
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="text-xl font-semibold">{item.value}</div>
              <CardDescription className="text-[11px] leading-relaxed">
                {item.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <CardTitle className="flex flex-wrap items-center gap-3 text-base">
                Sync schedule
                <Badge
                  variant="secondary"
                  className="border-secondary/40 bg-secondary/30 text-secondary-foreground gap-1 rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase"
                >
                  <CalendarClock className="size-3" /> Automatic
                </Badge>
              </CardTitle>
              <CardDescription className="text-xs leading-relaxed">
                Control cadence per playlist or tweak everything from here.
              </CardDescription>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={onOpenQuickActions}
            >
              Open quick panel
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <dl className="grid gap-2 text-xs">
            <div className="border-muted/40 bg-muted/20 flex flex-col gap-1 rounded-lg border px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-muted-foreground font-medium tracking-wide uppercase">
                Next automatic sync
              </dt>
              <dd className="text-foreground text-sm font-semibold">
                {nextSync ?? (
                  <span className="text-muted-foreground font-normal">
                    Waiting to be scheduled
                  </span>
                )}
              </dd>
            </div>
            <div className="border-muted/40 bg-muted/20 flex flex-col gap-1 rounded-lg border px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-muted-foreground font-medium tracking-wide uppercase">
                Last global sync
              </dt>
              <dd className="text-foreground text-sm font-semibold">
                {lastGlobalSync ?? (
                  <span className="text-muted-foreground font-normal">
                    Never
                  </span>
                )}
              </dd>
            </div>
          </dl>

          <div className="border-muted/40 bg-muted/10 text-muted-foreground rounded-lg border border-dashed p-3 text-xs leading-relaxed">
            Current status: <strong>{statusLabel(syncStatus)}</strong>.
            Personalize per-playlist scheduling or trigger a quick sync whenever
            you need.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function statusLabel(status: PlaylistOverviewProps["syncStatus"]) {
  switch (status) {
    case "idle":
      return "Pronto"
    case "syncing":
      return "Sincronizando"
    case "paused":
      return "Pausado"
    default:
      return status
  }
}
