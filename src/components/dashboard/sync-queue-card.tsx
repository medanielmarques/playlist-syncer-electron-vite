import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, Loader2, PauseCircle, PlayCircle } from "lucide-react"

export type QueueEntry = {
  id: string
  title: string
  playlistName: string
  status: "pending" | "downloading" | "processing" | "completed" | "error"
  eta?: string
  progress?: number
}

type SyncQueueCardProps = {
  queue: QueueEntry[]
  onOpenQueue: () => void
  onPauseAll: () => void
  onResumeAll: () => void
}

export function SyncQueueCard({
  queue,
  onOpenQueue,
  onPauseAll,
  onResumeAll,
}: SyncQueueCardProps) {
  const activeEntries = queue.slice(0, 3)
  const hasActive = activeEntries.length > 0

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            Sync queue
            <Badge variant="outline" className="font-medium">
              {queue.length}
            </Badge>
          </CardTitle>
          <CardDescription className="text-xs">
            Quick view of the last few jobs.
          </CardDescription>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          onClick={onOpenQueue}
          aria-label="Open full queue"
        >
          <ArrowRight className="size-4" />
        </Button>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        {!hasActive && (
          <div className="bg-muted/15 text-muted-foreground flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed px-4 py-6 text-center text-xs">
            Nothing running right now.
            <span className="mt-1">Start a sync when you are ready.</span>
          </div>
        )}

        {hasActive && (
          <div className="grid gap-3">
            {activeEntries.map((entry) => (
              <div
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
                  <Badge variant="secondary" className="text-[11px] capitalize">
                    {statusLabel(entry.status)}
                  </Badge>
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
              </div>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="bg-muted/10 flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs">
        <Button
          variant="outline"
          size="sm"
          className="gap-1"
          onClick={onPauseAll}
        >
          <PauseCircle className="size-3" /> Pause all
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="gap-1"
          onClick={onResumeAll}
        >
          <PlayCircle className="size-3" /> Resume
        </Button>
      </CardFooter>
    </Card>
  )
}

function statusLabel(status: QueueEntry["status"]) {
  switch (status) {
    case "pending":
      return "Pending"
    case "downloading":
      return "Downloading"
    case "processing":
      return "Processing"
    case "completed":
      return "Completed"
    case "error":
      return "Error"
    default:
      return status
  }
}
