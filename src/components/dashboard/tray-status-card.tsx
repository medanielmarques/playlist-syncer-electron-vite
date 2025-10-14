import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import {
  LaptopMinimalCheck,
  Megaphone,
  Pause,
  Play,
  Settings2,
} from "lucide-react"

type TrayStatusCardProps = {
  trayEnabled: boolean
  notificationsEnabled: boolean
  onToggleTray: (enabled: boolean) => void
  onToggleNotifications: (enabled: boolean) => void
  onOpenPreferences: () => void
}

export function TrayStatusCard({
  trayEnabled,
  notificationsEnabled,
  onToggleTray,
  onToggleNotifications,
  onOpenPreferences,
}: TrayStatusCardProps) {
  return (
    <Card className="flex flex-col justify-between">
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <LaptopMinimalCheck className="text-primary size-4" /> Background
            helper
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={onOpenPreferences}>
            <Settings2 className="size-4" />
          </Button>
        </div>
        <CardDescription>
          Configure how the app behaves minimized and receive download
          notifications.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/30 flex items-center justify-between gap-4 rounded-lg border px-3 py-2 text-sm">
          <div>
            <p className="text-foreground font-medium">Enable tray icon</p>
            <p className="text-muted-foreground text-xs">
              Keeps syncing active even when the window is closed.
            </p>
          </div>
          <Switch checked={trayEnabled} onCheckedChange={onToggleTray} />
        </div>

        <div className="bg-muted/30 flex items-center justify-between gap-4 rounded-lg border px-3 py-2 text-sm">
          <div>
            <p className="text-foreground font-medium">Notifications</p>
            <p className="text-muted-foreground text-xs">
              Receive alerts for new videos and potential errors.
            </p>
          </div>
          <Switch
            checked={notificationsEnabled}
            onCheckedChange={onToggleNotifications}
          />
        </div>
      </CardContent>
      <CardFooter className="bg-muted/10 flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 text-sm">
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          onClick={() => onToggleTray(!trayEnabled)}
        >
          {trayEnabled ? (
            <Pause className="size-4" />
          ) : (
            <Play className="size-4" />
          )}
          {trayEnabled ? "Pause temporarily" : "Activate now"}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="gap-2"
          onClick={() => onToggleNotifications(!notificationsEnabled)}
        >
          <Megaphone className="size-4" />
          {notificationsEnabled ? "Mute notifications" : "Enable notifications"}
        </Button>
      </CardFooter>
    </Card>
  )
}
