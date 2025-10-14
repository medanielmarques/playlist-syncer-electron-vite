import { PlaylistOverview } from "@/components/dashboard/playlist-overview"
import { QuickActionsSheet } from "@/components/dashboard/quick-actions-sheet"
import { useState } from "react"

type DashboardMetricsSectionProps = {
  playlistTotals: {
    playlists: number
    syncedVideos: number
    pendingVideos: number
    storageUsed: string
  }
  syncStatus: SyncStatus
  onSyncStatusChange: (status: SyncStatus) => void
  trayEnabled: boolean
  notificationsEnabled: boolean
  onToggleTray: (enabled: boolean) => void
  onToggleNotifications: (enabled: boolean) => void
}

type SyncStatus = "idle" | "syncing" | "paused"

export function DashboardMetricsSection({
  playlistTotals,
  syncStatus,
  onSyncStatusChange,
  trayEnabled,
  notificationsEnabled,
  onToggleTray,
  onToggleNotifications,
}: DashboardMetricsSectionProps) {
  const [quickPanelOpen, setQuickPanelOpen] = useState(false)

  return (
    <section className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_1fr]">
      <PlaylistOverview
        totals={playlistTotals}
        nextSync="3:30 PM"
        lastGlobalSync="12 minutes ago"
        syncStatus={syncStatus}
        onOpenQuickActions={() => setQuickPanelOpen(true)}
      />

      <QuickActionsSheet
        open={quickPanelOpen}
        onOpenChange={setQuickPanelOpen}
        syncStatus={syncStatus}
        onSyncStatusChange={onSyncStatusChange}
        trayEnabled={trayEnabled}
        notificationsEnabled={notificationsEnabled}
        onToggleTray={onToggleTray}
        onToggleNotifications={onToggleNotifications}
      />
    </section>
  )
}
