import {
  AddPlaylistDialog,
  SyncFrequency,
} from "@/components/dashboard/add-playlist-dialog"
import { PlaylistEmptyState } from "@/components/dashboard/playlist-empty-state"
import {
  PlaylistList,
  type PlaylistSummary,
} from "@/components/dashboard/playlist-list"
import { SyncNowSheet } from "@/components/dashboard/sync-now-sheet"
import { Input } from "@/components/ui/input"
import { useMemo } from "react"

type PlaylistsSectionProps = {
  playlists: PlaylistSummary[]
  searchTerm: string
  defaultDestination: string
  addDialogOpen: boolean
  onAddDialogOpenChange: (open: boolean) => void
  onSearchChange: (term: string) => void
  onCreatePlaylist: (data: {
    name: string
    url: string
    destination?: string
    autoSync: boolean
    frequency: SyncFrequency
  }) => void
  onToggleAutoSync: (playlistId: string, nextValue: boolean) => void
  onQueueSync: (playlistId: string) => void
  onPauseSync: (playlistId: string) => void
  onDelete: (playlistId: string) => void
  onOpenDetails?: (playlistId: string) => void
  onSyncAll: () => void
  onSyncPlaylists: (playlistIds: string[]) => void
}

export function PlaylistsSection({
  playlists,
  searchTerm,
  defaultDestination,
  addDialogOpen,
  onAddDialogOpenChange,
  onSearchChange,
  onCreatePlaylist,
  onToggleAutoSync,
  onQueueSync,
  onPauseSync,
  onDelete,
  onOpenDetails,
  onSyncAll,
  onSyncPlaylists,
}: PlaylistsSectionProps) {
  const filteredPlaylists = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return playlists
    return playlists.filter((playlist) =>
      [playlist.name, playlist.destination, playlist.frequencyLabel].some(
        (value) => value.toLowerCase().includes(term),
      ),
    )
  }, [playlists, searchTerm])

  const playlistOptions = useMemo(
    () =>
      playlists.map((playlist) => ({
        id: playlist.id,
        name: playlist.name,
        pending: playlist.pendingItems,
      })),
    [playlists],
  )

  return (
    <div className="flex flex-col gap-4 rounded-xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-2">
          <h2 className="text-lg font-semibold">Playlists</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Input
            placeholder="Search playlists"
            className="w-full min-w-[260px] lg:w-72"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <SyncNowSheet
            playlistOptions={playlistOptions}
            onSyncAll={onSyncAll}
            onSyncPlaylists={onSyncPlaylists}
          />
          <AddPlaylistDialog
            defaultDestination={defaultDestination}
            onCreatePlaylist={onCreatePlaylist}
            open={addDialogOpen}
            onOpenChange={onAddDialogOpenChange}
          />
        </div>
      </div>

      {filteredPlaylists.length === 0 ? (
        <PlaylistEmptyState
          onCreateClick={() => onAddDialogOpenChange(true)}
          defaultDestination={defaultDestination}
        />
      ) : (
        <PlaylistList
          playlists={filteredPlaylists}
          onToggleAutoSync={onToggleAutoSync}
          onQueueSync={onQueueSync}
          onPauseSync={onPauseSync}
          onOpenDetails={onOpenDetails ?? (() => {})}
          onDelete={onDelete}
        />
      )}
    </div>
  )
}
