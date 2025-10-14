/// <reference types="vite-electron-plugin/electron-env" />

declare namespace NodeJS {
  interface ProcessEnv {
    VSCODE_DEBUG?: "true"
    /**
     * The built directory structure
     *
     * ```tree
     * ├─┬ dist-electron
     * │ ├─┬ main
     * │ │ └── index.js    > Electron-Main
     * │ └─┬ preload
     * │   └── index.mjs   > Preload-Scripts
     * ├─┬ dist
     * │ └── index.html    > Electron-Renderer
     * ```
     */
    APP_ROOT: string
    /** /dist/ or /public/ */
    VITE_PUBLIC: string
  }
}

interface DownloadResult {
  success: boolean
  message: string
  filePath?: string
}

interface Window {
  ipcRenderer: {
    on: (...args: any[]) => any
    off: (...args: any[]) => any
    send: (...args: any[]) => any
    invoke: (...args: any[]) => any
    downloadVideo: (
      url: string,
      destination?: string,
    ) => Promise<DownloadResult>
  }
}
