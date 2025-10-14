import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PlayCircle } from "lucide-react"
import { useState } from "react"

type SyncNowSheetProps = {
  playlistOptions: { id: string; name: string; pending: number }[]
  onSyncAll: () => void
  onSyncPlaylists: (playlistIds: string[]) => void
}

export function SyncNowSheet({
  playlistOptions,
  onSyncAll,
}: SyncNowSheetProps) {
  const [selectedPlaylists, setSelectedPlaylists] = useState<string[]>([])

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="lg" className="w-32 gap-2" variant="outline">
          <PlayCircle className="size-4" /> Sync all
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="px-4 sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Run a sync</SheetTitle>
          <SheetDescription>
            Sync everything or pick exactly which playlists you want.
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="all" className="mt-6 space-y-6">
          <TabsList className="grid grid-cols-2">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="selected">Playlists</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="bg-muted/30 text-muted-foreground rounded-lg p-4 text-sm">
              <p>
                We will sync every enabled playlist. Only new files will be
                downloaded.
              </p>
            </div>

            <div className="space-y-6">
              <SheetFooter className="flex-row justify-end">
                <SheetClose asChild>
                  <Button type="button" variant="ghost">
                    Cancel
                  </Button>
                </SheetClose>

                <SheetClose asChild>
                  <Button
                    type="button"
                    className="gap-2"
                    onClick={() => onSyncAll()}
                  >
                    <PlayCircle className="size-4" /> Confirm sync
                  </Button>
                </SheetClose>
              </SheetFooter>
            </div>
          </TabsContent>

          <TabsContent value="selected" className="space-y-6">
            <div className="space-y-4">
              <p className="text-muted-foreground text-sm">
                Choose which playlists to queue when you only need a subset.
              </p>
              <div className="flex max-h-48 flex-col gap-4 rounded-md p-2">
                {playlistOptions.map((playlist) => (
                  <label
                    key={playlist.id}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-md border px-3 py-2 text-sm"
                  >
                    <span className="flex flex-col">
                      <span className="text-foreground font-medium">
                        {playlist.name}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {playlist.pending} pending
                      </span>
                    </span>

                    <Checkbox
                      checked={selectedPlaylists.includes(playlist.id)}
                      onCheckedChange={(checked) => {
                        setSelectedPlaylists((prev) => {
                          if (checked === true) {
                            return [...prev, playlist.id]
                          }
                          if (checked === false) {
                            return prev.filter((id) => id !== playlist.id)
                          }
                          return prev
                        })
                      }}
                      aria-label={`Select ${playlist.name}`}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <SheetFooter className="flex-row justify-end">
                <SheetClose asChild>
                  <Button type="button" variant="ghost">
                    Cancel
                  </Button>
                </SheetClose>

                <SheetClose asChild>
                  <Button
                    type="button"
                    className="gap-2"
                    onClick={() => onSyncAll()}
                  >
                    <PlayCircle className="size-4" /> Confirm sync
                  </Button>
                </SheetClose>
              </SheetFooter>
            </div>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  )
}
