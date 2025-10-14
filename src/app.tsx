import { SyncFrequency } from "@/components/dashboard/add-playlist-dialog";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardMetricsSection } from "@/components/dashboard/dashboard-metrics-section";
import { type PlaylistSummary } from "@/components/dashboard/playlist-list";
import { PlaylistsSection } from "@/components/dashboard/playlists-section";
import { useMemo, useState } from "react";

const defaultDestination = "~/Videos/Playlist Sync";

const initialPlaylists: PlaylistSummary[] = [
  {
    id: "1",
    name: "Weekly new music",
    url: "https://youtube.com/playlist?list=abc123",
    destination: `${defaultDestination}/Music`,
    autoSync: true,
    frequencyLabel: "Every hour",
    includeShorts: false,
    pendingItems: 3,
    lastSyncedAt: "12 minutes ago",
    lastRunStatus: "success",
    syncing: false,
  },
  {
    id: "2",
    name: "Tech talks",
    url: "https://youtube.com/playlist?list=def456",
    destination: `${defaultDestination}/Tech Talks`,
    autoSync: false,
    frequencyLabel: "Manual sync",
    includeShorts: true,
    pendingItems: 0,
    lastSyncedAt: "2 days ago",
    lastRunStatus: "warning",
    lastRunSummary: "1 video skipped (disk full).",
    syncing: false,
  },
  {
    id: "3",
    name: "Courses & workshops",
    url: "https://youtube.com/playlist?list=ghi789",
    destination: `${defaultDestination}/Cursos`,
    autoSync: true,
    frequencyLabel: "Daily",
    includeShorts: false,
    pendingItems: 7,
    lastSyncedAt: "30 minutes ago",
    lastRunStatus: "error",
    lastRunSummary: "Network error, will retry.",
    syncing: true,
  },
];

type SyncStatus = "idle" | "syncing" | "paused";

export function App() {
  const [playlists, setPlaylists] =
    useState<PlaylistSummary[]>(initialPlaylists);
  const [searchTerm, setSearchTerm] = useState("");
  const [trayEnabled, setTrayEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");
  const [addDialogOpen, setAddDialogOpen] = useState(false);

  const totals = useMemo(
    () => ({
      playlists: playlists.length,
      pendingVideos: playlists.reduce(
        (acc, playlist) => acc + playlist.pendingItems,
        0
      ),
      syncedVideos: 412,
      storageUsed: "128 GB",
    }),
    [playlists]
  );

  const handleCreatePlaylist = (data: {
    name: string;
    url: string;
    destination?: string;
    autoSync: boolean;
    frequency: SyncFrequency;
  }) => {
    const newPlaylist: PlaylistSummary = {
      id: crypto.randomUUID(),
      name: data.name,
      url: data.url,
      destination: data.destination ?? defaultDestination,
      autoSync: data.autoSync,
      frequencyLabel: labelFromFrequency(data.frequency),
      includeShorts: false,
      pendingItems: 0,
      lastRunStatus: undefined,
    };

    setPlaylists((prev) => [newPlaylist, ...prev]);
  };

  const handleToggleAutoSync = (playlistId: string, nextValue: boolean) => {
    setPlaylists((prev) =>
      prev.map((playlist) =>
        playlist.id === playlistId
          ? {
              ...playlist,
              autoSync: nextValue,
            }
          : playlist
      )
    );
  };

  const handleDelete = (playlistId: string) => {
    setPlaylists((prev) =>
      prev.filter((playlist) => playlist.id !== playlistId)
    );
  };

  const handleSyncAll = () => setSyncStatus("syncing");
  const handleSyncPlaylists = (_playlistIds: string[]) =>
    setSyncStatus("syncing");
  const handleQueueSync = (_playlistId: string) => setSyncStatus("syncing");
  const handlePauseSync = (_playlistId: string) => setSyncStatus("paused");

  return (
    <div className="from-background via-background to-background/80 min-h-dvh">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pt-8 pb-12 lg:px-8">
        <DashboardHeader />

        <PlaylistsSection
          playlists={playlists}
          searchTerm={searchTerm}
          defaultDestination={defaultDestination}
          addDialogOpen={addDialogOpen}
          onAddDialogOpenChange={setAddDialogOpen}
          onSearchChange={setSearchTerm}
          onCreatePlaylist={handleCreatePlaylist}
          onToggleAutoSync={handleToggleAutoSync}
          onQueueSync={handleQueueSync}
          onPauseSync={handlePauseSync}
          onDelete={handleDelete}
          onSyncAll={handleSyncAll}
          onSyncPlaylists={handleSyncPlaylists}
        />

        <DashboardMetricsSection
          playlistTotals={totals}
          syncStatus={syncStatus}
          onSyncStatusChange={setSyncStatus}
          trayEnabled={trayEnabled}
          notificationsEnabled={notificationsEnabled}
          onToggleTray={setTrayEnabled}
          onToggleNotifications={setNotificationsEnabled}
        />
      </div>
    </div>
  );
}

function labelFromFrequency(frequency: SyncFrequency) {
  switch (frequency) {
    case "manual":
      return "Manual sync";
    case "15m":
      return "Every 15 minutes";
    case "hourly":
      return "Every hour";
    case "daily":
      return "Daily";
    case "weekly":
      return "Weekly";
    default:
      return "Manual sync";
  }
}
