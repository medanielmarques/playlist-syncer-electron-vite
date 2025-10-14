import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CloudDownload, FolderOpen, Plus } from "lucide-react"

type PlaylistEmptyStateProps = {
  onCreateClick: () => void
  defaultDestination?: string
}

export function PlaylistEmptyState({
  onCreateClick,
  defaultDestination,
}: PlaylistEmptyStateProps) {
  return (
    <Card className="bg-muted/20 flex flex-col items-center justify-center gap-6 border-dashed py-12 text-center">
      <CardHeader className="space-y-3">
        <div className="bg-primary/10 text-primary mx-auto flex size-12 items-center justify-center rounded-full">
          <CloudDownload className="size-6" />
        </div>
        <CardTitle className="text-2xl font-semibold">
          Start by adding a playlist
        </CardTitle>
        <CardDescription className="text-balance">
          Add a playlist URL so the app watches for new videos and downloads
          them automatically to{" "}
          {defaultDestination ? (
            <span className="text-foreground font-medium">
              {defaultDestination}
            </span>
          ) : (
            <span className="text-foreground font-medium">
              your chosen folder
            </span>
          )}
          .
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex flex-col gap-4">
        <Button size="lg" onClick={onCreateClick} className="gap-2">
          <Plus className="size-4" />
          Add playlist
        </Button>
        <p className="text-muted-foreground text-sm">
          You can adjust filters, download quality, and destination later.
        </p>
        <div className="text-muted-foreground flex flex-wrap justify-center gap-2 text-xs">
          <span className="bg-background inline-flex items-center gap-1 rounded-md border px-2 py-1">
            <FolderOpen className="size-3" /> Safe local folder
          </span>
          <span className="bg-background inline-flex items-center gap-1 rounded-md border px-2 py-1">
            <CloudDownload className="size-3" /> Downloads only what is new
          </span>
        </div>
      </CardFooter>
    </Card>
  )
}
