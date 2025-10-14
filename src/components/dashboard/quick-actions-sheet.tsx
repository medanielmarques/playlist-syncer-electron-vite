import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { BadgeCheck, Loader2, PauseCircle, PlayCircle } from "lucide-react"

type SyncStatus = "idle" | "syncing" | "paused"

type QuickActionsSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  syncStatus: SyncStatus
  onSyncStatusChange: (status: SyncStatus) => void
  trayEnabled: boolean
  notificationsEnabled: boolean
  onToggleTray: (enabled: boolean) => void
  onToggleNotifications: (enabled: boolean) => void
}

const queuePreview = [
  {
    id: "download-1",
    title: "How to use yt-dlp in 2025",
    playlistName: "Courses & workshops",
    status: "downloading" as const,
    eta: "03:24",
    progress: 42,
  },
  {
    id: "download-2",
    title: "Weekly highlights",
    playlistName: "Weekly new music",
    status: "processing" as const,
    eta: "--",
    progress: 75,
  },
]

export function QuickActionsSheet({
  open,
  onOpenChange,
  syncStatus,
  onSyncStatusChange,
  trayEnabled,
  notificationsEnabled,
  onToggleTray,
  onToggleNotifications,
}: QuickActionsSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="max-h-[85vh] overflow-y-auto rounded-t-2xl border-t px-0 pt-4 pb-8 sm:pt-6"
      >
        <SheetHeader className="px-6">
          <SheetTitle>Quick actions</SheetTitle>
          <SheetDescription>
            Monitor the queue, adjust notifications and control the sync without
            cluttering the main panel.
          </SheetDescription>
        </SheetHeader>

        <div className="grid gap-6 px-6 pt-4">
          <section className="space-y-4">
            <header className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Sync queue</p>
                <p className="text-muted-foreground text-xs">
                  Latest jobs. Open the app to see more details.
                </p>
              </div>
              <span className="text-muted-foreground text-xs tracking-wide uppercase">
                {queuePreview.length} ativos
              </span>
            </header>

            <div className="grid gap-3">
              {queuePreview.map((entry) => (
                <article
                  key={entry.id}
                  className="border-border/60 bg-muted/20 rounded-lg border p-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-foreground line-clamp-2 font-medium">
                        {entry.title}
                      </p>
                      <p className="text-muted-foreground text-[11px] tracking-wide uppercase">
                        {entry.playlistName}
                      </p>
                    </div>
                    <BadgeCheck className="text-primary size-4" />
                  </div>

                  <div className="mt-3 grid gap-2">
                    <Progress value={entry.progress ?? 0} className="h-1.5" />
                    <div className="text-muted-foreground flex items-center justify-between text-[11px]">
                      <span>ETA {entry.eta ?? "--"}</span>
                      {entry.status === "downloading" && (
                        <span className="text-primary flex items-center gap-1">
                          <Loader2 className="size-3 animate-spin" />
                          Downloading
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                className="gap-2"
                onClick={() => onSyncStatusChange("paused")}
              >
                <PauseCircle className="size-4" /> Pause all
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="gap-2"
                onClick={() => onSyncStatusChange("syncing")}
              >
                <PlayCircle className="size-4" /> Resume downloads
              </Button>
            </div>
          </section>

          <section className="space-y-4">
            <header className="space-y-1">
              <p className="text-sm font-medium">Quick preferences</p>
              <p className="text-muted-foreground text-xs">
                Ajuste comportamento em segundo plano e notificações.
              </p>
            </header>

            <div className="space-y-3">
              <div className="bg-muted/20 flex items-center justify-between gap-4 rounded-lg border px-3 py-2 text-sm">
                <div>
                  <p className="font-medium">Tray icon</p>
                  <p className="text-muted-foreground text-xs">
                    Keep downloads active even with the window closed.
                  </p>
                </div>
                <Switch checked={trayEnabled} onCheckedChange={onToggleTray} />
              </div>

              <div className="bg-muted/20 flex items-center justify-between gap-4 rounded-lg border px-3 py-2 text-sm">
                <div>
                  <p className="font-medium">Notifications</p>
                  <p className="text-muted-foreground text-xs">
                    Alerts for new videos and possible errors.
                  </p>
                </div>
                <Switch
                  checked={notificationsEnabled}
                  onCheckedChange={onToggleNotifications}
                />
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <header className="space-y-1">
              <p className="text-sm font-medium">Global state</p>
              <p className="text-muted-foreground text-xs">
                Quickly see the overall sync status.
              </p>
            </header>

            <div className="border-muted/50 bg-muted/10 rounded-lg border px-3 py-3 text-xs leading-relaxed">
              Current status: <strong>{statusLabel(syncStatus)}</strong>. Use
              the controls above to pause or resume without leaving this screen.
            </div>
          </section>
        </div>
      </SheetContent>
    </Sheet>
  )
}

function statusLabel(status: SyncStatus) {
  switch (status) {
    case "idle":
      return "Ready"
    case "syncing":
      return "Syncing"
    case "paused":
      return "Paused"
    default:
      return status
  }
}
