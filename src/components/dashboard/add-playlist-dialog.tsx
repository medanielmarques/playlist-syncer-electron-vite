import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Download, PanelsTopLeft, PlusIcon, ShieldCheck } from "lucide-react"
import { useMemo, useState } from "react"
import type { FormEvent } from "react"

export type PlaylistFormValues = {
  name: string
  url: string
  destination?: string
  autoSync: boolean
  frequency: SyncFrequency
  downloadQuality: "best" | "1080p" | "720p" | "audio"
  downloadCaptions: boolean
  includeShorts: boolean
}

export type SyncFrequency = "manual" | "15m" | "hourly" | "daily" | "weekly"

type AddPlaylistDialogProps = {
  defaultDestination?: string
  onCreatePlaylist: (values: PlaylistFormValues) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const defaultFormState: PlaylistFormValues = {
  name: "",
  url: "",
  destination: "",
  autoSync: true,
  frequency: "hourly",
  downloadQuality: "best",
  downloadCaptions: true,
  includeShorts: false,
}

const frequencyLabels: Record<SyncFrequency, string> = {
  manual: "Manual only",
  "15m": "Every 15 minutes",
  hourly: "Every hour",
  daily: "Daily",
  weekly: "Weekly",
}

export function AddPlaylistDialog({
  defaultDestination,
  onCreatePlaylist,
  open: controlledOpen,
  onOpenChange,
}: AddPlaylistDialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false)
  const [formState, setFormState] =
    useState<PlaylistFormValues>(defaultFormState)

  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen

  const setOpen = (nextOpen: boolean) => {
    if (!isControlled) {
      setUncontrolledOpen(nextOpen)
    }
    onOpenChange?.(nextOpen)
  }

  const isValid = useMemo(() => {
    return formState.name.trim().length > 2 && formState.url.trim().length > 10
  }, [formState])

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) {
      setFormState((prev) => ({
        ...defaultFormState,
        destination: prev.destination,
      }))
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isValid) return

    const payload: PlaylistFormValues = {
      ...formState,
      destination: formState.destination || defaultDestination,
      frequency: formState.autoSync ? formState.frequency : "manual",
    }

    onCreatePlaylist(payload)
    setFormState((prev) => ({
      ...defaultFormState,
      destination: prev.destination,
    }))
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="lg" className="gap-2">
          <PlusIcon className="size-4" />
          New playlist
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add a playlist</DialogTitle>
          <DialogDescription>
            Register playlists so new videos sync to your library automatically.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] pr-4">
          <form onSubmit={handleSubmit} className="grid gap-8 py-2">
            <section className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="url">Playlist URL</Label>
                <Input
                  id="url"
                  type="url"
                  placeholder="https://www.youtube.com/playlist?list=..."
                  value={formState.url}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      url: event.target.value,
                    }))
                  }
                  required
                />
              </div>

              <div className="bg-muted/40 grid gap-3 rounded-lg border p-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-primary size-4" />
                  <div>
                    <p className="text-sm font-medium">Default destination</p>
                    <p className="text-muted-foreground text-xs">
                      Customize a folder per playlist whenever you need.
                    </p>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="destination">Target folder</Label>
                  <Input
                    id="destination"
                    placeholder={defaultDestination || "Pick a folder"}
                    value={formState.destination ?? ""}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        destination: event.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            </section>

            <Separator />

            <section className="grid gap-6">
              <div className="bg-card flex items-center justify-between gap-4 rounded-lg border p-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium">Automatic sync</p>
                  <p className="text-muted-foreground text-xs">
                    Keep this enabled to sync without manual steps.
                  </p>
                </div>
                <Switch
                  checked={formState.autoSync}
                  onCheckedChange={(checked) =>
                    setFormState((prev) => ({ ...prev, autoSync: checked }))
                  }
                />
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label>Frequency</Label>
                  <Select
                    value={formState.frequency}
                    onValueChange={(value: SyncFrequency) =>
                      setFormState((prev) => ({ ...prev, frequency: value }))
                    }
                    disabled={!formState.autoSync}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose cadence" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(frequencyLabels)
                        .filter(([key]) => key !== "manual")
                        .map(([value, label]) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Download quality</Label>
                  <Select
                    value={formState.downloadQuality}
                    onValueChange={(
                      value: PlaylistFormValues["downloadQuality"],
                    ) =>
                      setFormState((prev) => ({
                        ...prev,
                        downloadQuality: value,
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="best">Best available</SelectItem>
                      <SelectItem value="1080p">1080p</SelectItem>
                      <SelectItem value="720p">720p</SelectItem>
                      <SelectItem value="audio">Audio only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="bg-muted/30 grid gap-4 rounded-lg border p-4">
                <div className="flex items-center gap-3">
                  <Download className="text-primary size-4" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Download options</p>
                    <p className="text-muted-foreground text-xs">
                      Choose what accompanies each video download.
                    </p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="bg-background flex items-center justify-between gap-4 rounded-md border px-3 py-2">
                    <span className="text-sm">Download captions</span>
                    <Switch
                      checked={formState.downloadCaptions}
                      onCheckedChange={(checked) =>
                        setFormState((prev) => ({
                          ...prev,
                          downloadCaptions: checked,
                        }))
                      }
                    />
                  </label>
                  <label className="bg-background flex items-center justify-between gap-4 rounded-md border px-3 py-2">
                    <span className="text-sm">Include Shorts</span>
                    <Switch
                      checked={formState.includeShorts}
                      onCheckedChange={(checked) =>
                        setFormState((prev) => ({
                          ...prev,
                          includeShorts: checked,
                        }))
                      }
                    />
                  </label>
                </div>
              </div>
            </section>

            <DialogFooter>
              <Button
                type="button"
                variant="ghost"
                onClick={() => handleOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={!isValid}>
                Create playlist
              </Button>
            </DialogFooter>
          </form>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
