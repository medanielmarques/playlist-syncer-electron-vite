import { app, ipcMain } from "electron"
import { spawn } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

interface DownloadResult {
  success: boolean
  message: string
  filePath?: string
}

/**
 * Get the path to the yt-dlp binary
 */
function getYtDlpPath(): string {
  const isDev = !app.isPackaged

  if (isDev) {
    // In development, use the binary from resources/bin
    const binPath = path.join(process.cwd(), "resources", "bin", "yt-dlp")
    const binPathExe = path.join(
      process.cwd(),
      "resources",
      "bin",
      "yt-dlp.exe",
    )

    if (process.platform === "win32") {
      return binPathExe
    }
    return binPath
  } else {
    // In production, binary is bundled in resources
    const resourcesPath = process.resourcesPath
    const binPath = path.join(resourcesPath, "bin", "yt-dlp")
    const binPathExe = path.join(resourcesPath, "bin", "yt-dlp.exe")

    if (process.platform === "win32") {
      return binPathExe
    }
    return binPath
  }
}

/**
 * Download a video using yt-dlp
 */
async function downloadVideo(
  url: string,
  destinationFolder?: string,
): Promise<DownloadResult> {
  try {
    const ytDlpPath = getYtDlpPath()

    // Check if yt-dlp binary exists
    if (!fs.existsSync(ytDlpPath)) {
      return {
        success: false,
        message: `yt-dlp binary not found at: ${ytDlpPath}. Please run 'npm run download-ytdlp' to download it.`,
      }
    }

    // Use provided destination or default to Downloads/PLaylist Syncer
    const downloadPath =
      destinationFolder ||
      path.join(os.homedir(), "Downloads", "PLaylist Syncer")

    // Create destination folder if it doesn't exist
    if (!fs.existsSync(downloadPath)) {
      fs.mkdirSync(downloadPath, { recursive: true })
    }

    // Output template for downloaded files
    const outputTemplate = path.join(downloadPath, "%(title)s.%(ext)s")

    // yt-dlp arguments
    const args = [
      url,
      "-o",
      outputTemplate,
      "--format",
      "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best",
      "--merge-output-format",
      "mp4",
      "--no-mtime", // Don't use Last-modified header for file modification time
      "--no-check-certificates", // Skip certificate verification (use with caution)
      "--download-archive",
    ]

    return new Promise((resolve) => {
      const ytdlp = spawn(ytDlpPath, args)

      let stdout = ""
      let stderr = ""
      let downloadedFile = ""

      ytdlp.stdout.on("data", (data) => {
        const output = data.toString()
        stdout += output
        console.log("[yt-dlp]:", output.trim())

        // Try to extract the downloaded file path
        const mergeMatch = output.match(
          /\[Merger\] Merging formats into "(.+)"/,
        )
        const destMatch = output.match(/\[download\] Destination: (.+)/)

        if (mergeMatch) {
          downloadedFile = mergeMatch[1]
        } else if (destMatch && !downloadedFile) {
          downloadedFile = destMatch[1]
        }
      })

      ytdlp.stderr.on("data", (data) => {
        const output = data.toString()
        stderr += output
        console.error("[yt-dlp error]:", output.trim())
      })

      ytdlp.on("close", (code) => {
        if (code === 0) {
          resolve({
            success: true,
            message: `Video downloaded successfully to: ${downloadedFile || downloadPath}`,
            filePath: downloadedFile || downloadPath,
          })
        } else {
          resolve({
            success: false,
            message: `Download failed with code ${code}. ${stderr || stdout}`,
          })
        }
      })

      ytdlp.on("error", (error) => {
        resolve({
          success: false,
          message: `Failed to spawn yt-dlp: ${error.message}`,
        })
      })
    })
  } catch (error) {
    return {
      success: false,
      message: `Unexpected error: ${error instanceof Error ? error.message : String(error)}`,
    }
  }
}

/**
 * Register IPC handlers for download operations
 */
export function registerDownloadHandlers() {
  ipcMain.handle(
    "download-video",
    async (_event, url: string, destination?: string) => {
      console.log("Received download request for:", url)
      return await downloadVideo(url, destination)
    },
  )
}
