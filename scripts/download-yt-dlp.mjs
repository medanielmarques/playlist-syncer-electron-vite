#!/usr/bin/env node
import { chmodSync, createWriteStream, existsSync, mkdirSync } from "fs"
import { get } from "https"
import { dirname, join } from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const YTDLP_VERSION = "latest"
const YTDLP_BASE_URL =
  "https://github.com/yt-dlp/yt-dlp/releases/latest/download"

const platform = process.platform
const binDir = join(__dirname, "..", "resources", "bin")

// Determine the correct binary name based on platform
let binaryName
let downloadUrl

if (platform === "win32") {
  binaryName = "yt-dlp.exe"
  downloadUrl = `${YTDLP_BASE_URL}/yt-dlp.exe`
} else if (platform === "darwin") {
  binaryName = "yt-dlp"
  downloadUrl = `${YTDLP_BASE_URL}/yt-dlp_macos`
} else if (platform === "linux") {
  binaryName = "yt-dlp"
  downloadUrl = `${YTDLP_BASE_URL}/yt-dlp`
} else {
  console.error(`Unsupported platform: ${platform}`)
  process.exit(1)
}

const binaryPath = join(binDir, binaryName)

// Create bin directory if it doesn't exist
if (!existsSync(binDir)) {
  mkdirSync(binDir, { recursive: true })
  console.log(`Created directory: ${binDir}`)
}

// Check if binary already exists
if (existsSync(binaryPath)) {
  console.log(`yt-dlp binary already exists at: ${binaryPath}`)
  console.log("Skipping download. Delete the file to re-download.")
  process.exit(0)
}

console.log(`Downloading yt-dlp for ${platform}...`)
console.log(`URL: ${downloadUrl}`)
console.log(`Destination: ${binaryPath}`)

// Follow redirects manually
function download(url, destination, redirectCount = 0) {
  if (redirectCount > 5) {
    console.error("Too many redirects")
    process.exit(1)
  }

  get(url, (response) => {
    // Handle redirects
    if (response.statusCode === 301 || response.statusCode === 302) {
      console.log(`Following redirect to: ${response.headers.location}`)
      download(response.headers.location, destination, redirectCount + 1)
      return
    }

    if (response.statusCode !== 200) {
      console.error(
        `Failed to download: ${response.statusCode} ${response.statusMessage}`,
      )
      process.exit(1)
    }

    const fileStream = createWriteStream(destination)
    const totalSize = parseInt(response.headers["content-length"], 10)
    let downloadedSize = 0

    response.on("data", (chunk) => {
      downloadedSize += chunk.length
      const progress = ((downloadedSize / totalSize) * 100).toFixed(2)
      process.stdout.write(`\rProgress: ${progress}%`)
    })

    response.pipe(fileStream)

    fileStream.on("finish", () => {
      fileStream.close()
      console.log("\n✓ Download complete!")

      // Make executable on Unix systems
      if (platform !== "win32") {
        try {
          chmodSync(destination, 0o755)
          console.log("✓ Made binary executable")
        } catch (error) {
          console.error("Failed to make binary executable:", error.message)
          process.exit(1)
        }
      }

      console.log(`✓ yt-dlp is ready at: ${binaryPath}`)
    })

    fileStream.on("error", (error) => {
      console.error("Error writing file:", error.message)
      process.exit(1)
    })
  }).on("error", (error) => {
    console.error("Download error:", error.message)
    process.exit(1)
  })
}

download(downloadUrl, binaryPath)
