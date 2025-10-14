import { PlaylistCard } from "@/components/dashboard/playlist-card"
import { useMemo } from "react"

export type PlaylistSummary = {
  id: string
  name: string
  url: string
  destination: string
  autoSync: boolean
  frequencyLabel: string
  includeShorts: boolean
  pendingItems: number
  lastSyncedAt?: string
  lastRunStatus?: "success" | "warning" | "error"
  lastRunSummary?: string
  syncing?: boolean
}

type PlaylistListProps = {
  playlists: PlaylistSummary[]
  onToggleAutoSync: (playlistId: string, nextValue: boolean) => void
  onOpenDetails: (playlistId: string) => void
  onQueueSync: (playlistId: string) => void
  onPauseSync: (playlistId: string) => void
  onDelete: (playlistId: string) => void
}

export function PlaylistList({
  playlists,
  onToggleAutoSync,
  onOpenDetails,
  onQueueSync,
  onPauseSync,
  onDelete,
}: PlaylistListProps) {
  const hasPlaylists = playlists.length > 0

  const sortedPlaylists = useMemo(() => {
    return [...playlists].sort((a, b) => b.pendingItems - a.pendingItems)
  }, [playlists])

  if (!hasPlaylists) return null

  return (
    <div className="grid gap-4" data-testid="playlist-list">
      {sortedPlaylists.map((playlist) => (
        <PlaylistCard
          key={playlist.id}
          playlist={playlist}
          onToggleAutoSync={onToggleAutoSync}
          onOpenDetails={onOpenDetails}
          onQueueSync={onQueueSync}
          onPauseSync={onPauseSync}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
