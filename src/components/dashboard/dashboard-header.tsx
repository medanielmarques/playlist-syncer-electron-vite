import { ThemeToggle } from "@/components/theme-toggle";
import { useCallback } from "react";

export function DashboardHeader() {
  const handleCheckYtDlp = useCallback(async () => {
    try {
      console.info("yt-dlp version:");
    } catch (error) {
      console.error("Erro ao verificar yt-dlp:", error);
    }
  }, []);

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          Playlist Syncer
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleCheckYtDlp}
          className="border-border hover:bg-accent rounded-md border px-3 py-2 text-sm font-medium transition"
        >
          Testar yt-dlp
        </button>
        <ThemeToggle />
      </div>
    </header>
  );
}
