import type { PlaylistSummary } from "@/components/dashboard/playlist-list"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import {
  BadgeCheck,
  BellRing,
  Clock,
  ExternalLinkIcon,
  MoreVertical,
  PauseCircle,
  PlayCircle,
  RefreshCw,
  SquarePlayIcon,
  Trash2,
} from "lucide-react"

const statusBadgeStyles: Record<
  NonNullable<PlaylistSummary["lastRunStatus"]> | "idle",
  string
> = {
  success:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  warning:
    "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  error: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-300",
  idle: "bg-muted text-muted-foreground",
}

type PlaylistCardProps = {
  playlist: PlaylistSummary
  onToggleAutoSync: (playlistId: string, nextValue: boolean) => void
  onOpenDetails: (playlistId: string) => void
  onQueueSync: (playlistId: string) => void
  onPauseSync: (playlistId: string) => void
  onDelete: (playlistId: string) => void
}

export function PlaylistCard({
  playlist,
  onToggleAutoSync,
  onOpenDetails,
  onQueueSync,
  onPauseSync,
  onDelete,
}: PlaylistCardProps) {
  const pendingRatio = Math.min(playlist.pendingItems / 10, 1)
  const status = playlist.lastRunStatus ?? "idle"

  return (
    <Card className="border-border/70 bg-card/60 hover:border-primary/60 hover:bg-card border transition-all hover:shadow-lg">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <StatusBadges
            status={status}
            includeShorts={playlist.includeShorts}
          />
          <HeaderControls
            playlistId={playlist.id}
            autoSync={playlist.autoSync}
            onToggleAutoSync={onToggleAutoSync}
            onOpenDetails={onOpenDetails}
            onQueueSync={onQueueSync}
            onPauseSync={onPauseSync}
            onDelete={onDelete}
            playlistUrl={playlist.url}
          />
        </div>

        <div className="space-y-2">
          <CardTitle className="text-xl font-semibold tracking-tight">
            {playlist.name}
          </CardTitle>
          <MetadataRow
            frequencyLabel={playlist.frequencyLabel}
            destination={playlist.destination}
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <SyncStatusSection
          pendingItems={playlist.pendingItems}
          pendingRatio={pendingRatio}
          syncing={playlist.syncing}
          lastSyncedAt={playlist.lastSyncedAt}
          lastRunSummary={playlist.lastRunSummary}
        />

        <ActionSection
          playlistId={playlist.id}
          playlistUrl={playlist.url}
          onQueueSync={onQueueSync}
          onOpenDetails={onOpenDetails}
          onPauseSync={onPauseSync}
        />
      </CardContent>
    </Card>
  )
}

type StatusBadgesProps = {
  status: NonNullable<PlaylistSummary["lastRunStatus"]> | "idle"
  includeShorts: boolean
}

function StatusBadges({ status, includeShorts }: StatusBadgesProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="secondary" className="bg-primary/10 text-primary gap-1">
        <SquarePlayIcon className="size-3" /> YouTube
      </Badge>
      <Badge className={statusBadgeStyles[status]}>
        {status === "success" && "Sync completed"}
        {status === "warning" && "Sync with warnings"}
        {status === "error" && "Sync failed"}
        {status === "idle" && "Pending sync"}
      </Badge>
      {!includeShorts && (
        <Badge className="bg-muted text-muted-foreground">Shorts skipped</Badge>
      )}
    </div>
  )
}

type MetadataRowProps = Pick<PlaylistSummary, "frequencyLabel" | "destination">

function MetadataRow({ frequencyLabel, destination }: MetadataRowProps) {
  return (
    <div className="text-muted-foreground flex flex-wrap items-center gap-4 text-sm">
      <span className="flex items-center gap-1">
        <Clock className="size-3" /> {frequencyLabel}
      </span>
      <span className="flex items-center gap-1">
        <BadgeCheck className="size-3" /> Folder: {destination}
      </span>
    </div>
  )
}

type HeaderControlsProps = {
  playlistId: string
  autoSync: boolean
  onToggleAutoSync: (playlistId: string, nextValue: boolean) => void
  onOpenDetails: (playlistId: string) => void
  onQueueSync: (playlistId: string) => void
  onPauseSync: (playlistId: string) => void
  onDelete: (playlistId: string) => void
  playlistUrl: string
}

function HeaderControls({
  playlistId,
  autoSync,
  onToggleAutoSync,
  onOpenDetails,
  onQueueSync,
  onPauseSync,
  onDelete,
  playlistUrl,
}: HeaderControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="text-muted-foreground border-border/70 flex items-center gap-2 rounded-md px-3 py-2 text-xs">
        <span>Auto sync</span>
        <Switch
          className="data-[state=checked]:bg-primary"
          checked={autoSync}
          onCheckedChange={(checked) => onToggleAutoSync(playlistId, checked)}
        />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="More actions">
            <MoreVertical className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Quick actions</DropdownMenuLabel>

          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            onClick={() => onDelete(playlistId)}
          >
            <Trash2 className="size-4" /> Remove playlist
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => window.open(playlistUrl, "_blank")}>
            <ExternalLinkIcon className="size-4" />
            Open playlist
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

type SyncStatusSectionProps = {
  pendingItems: number
  pendingRatio: number
  syncing?: boolean
  lastSyncedAt?: string
  lastRunSummary?: string
}

function SyncStatusSection({
  pendingItems,
  pendingRatio,
  syncing,
  lastSyncedAt,
  lastRunSummary,
}: SyncStatusSectionProps) {
  const summaryText = !lastSyncedAt
    ? "First sync has not run yet."
    : `Last sync ${lastSyncedAt}${lastRunSummary ? ` · ${lastRunSummary}` : ""}`

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-3">
          <Progress
            value={pendingRatio * 100}
            aria-label={`${pendingItems} pending items`}
            className="h-2 w-32 sm:w-56"
          />
          <span className="text-muted-foreground text-sm font-medium">
            {pendingItems} pending
          </span>
        </div>
        {syncing && (
          <span className="bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium">
            <BellRing className="size-3 animate-bounce" /> Syncing
          </span>
        )}
      </div>

      <p className="text-muted-foreground flex items-center gap-2 text-sm">
        <RefreshCw className="size-3" />
        <span>{summaryText}</span>
      </p>
    </section>
  )
}

type ActionSectionProps = {
  playlistId: string
  playlistUrl: string
  onQueueSync: (playlistId: string) => void
  onOpenDetails: (playlistId: string) => void
  onPauseSync: (playlistId: string) => void
}

function ActionSection({
  playlistId,
  playlistUrl,
  onQueueSync,
  onOpenDetails,
  onPauseSync,
}: ActionSectionProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          className="gap-2"
          onClick={() => onQueueSync(playlistId)}
        >
          <PlayCircle className="size-4" /> Sync now
        </Button>

        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          onClick={() => onPauseSync(playlistId)}
        >
          <PauseCircle className="size-4" />
          Pause
        </Button>
      </div>
    </div>
  )
}
