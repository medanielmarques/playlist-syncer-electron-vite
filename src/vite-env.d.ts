/// <reference types="vite/client" />

interface DownloadResult {
  success: boolean
  message: string
  filePath?: string
}

interface Window {
  // expose in the `electron/preload/index.ts`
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
