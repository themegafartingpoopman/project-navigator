type PermissionPolicy = 'standard' | 'allow' | 'deny'

type BrowserUrlOverlayIpcItem = {
  kind: 'history' | 'open'
  url: string
  title: string
  favicon: string | null
  canRemove: boolean
}

type BrowserUrlOverlayIpcPayload = {
  rect: { x: number; y: number; width: number; height: number }
  items: BrowserUrlOverlayIpcItem[]
  highlightIndex: number
}

type DesktopTab = {
  id: string
  title: string
  url: string
  profile: string
  loading: boolean
  canGoBack: boolean
  canGoForward: boolean
  muted: boolean
  zoom: number
  dialog?: BrowserDialog | null
}

type BrowserDialog = {
  open: boolean
  type: string
  message: string
  defaultPrompt: string
  url: string
  tabId: string
  at: string
}

type RequestControls = {
  blockImages: boolean
  blockMedia: boolean
  blockFonts: boolean
  blockTrackers: boolean
  userAgent: string
  extraHeaders: Record<string, string>
}

type NetworkEntry = {
  id: number | string
  tabId: number
  method: string
  url: string
  statusCode: number
  type: string
  fromCache: boolean
  at: string
  error?: string
}

type ConsoleEntry = {
  id: string
  tabId: string
  webContentsId: number
  level: 'verbose' | 'info' | 'warning' | 'error' | string
  message: string
  sourceId: string
  line: number
  column: number
  url: string
  at: string
}

type DownloadEntry = {
  id: string
  filename: string
  url: string
  state: string
  receivedBytes: number
  totalBytes: number
  savePath: string
  at: string
}

type PermissionEntry = {
  id: string
  permission: string
  url: string
  decision: string
  at: string
}

type BrowserState = {
  activeTabId: string | null
  tabs: DesktopTab[]
  profiles: string[]
  permissionPolicy: PermissionPolicy
  requestControls: RequestControls
  browserIdentity: {
    userAgent: string
    activeTabHasElectronUA?: boolean
    activeProfile?: string
    sandboxed: boolean
    webSecurity: boolean
    pagePreload: boolean
    lastGoogleCookieMismatchAt?: number | null
  }
  networkLog: NetworkEntry[]
  consoleLog: ConsoleEntry[]
  downloads: DownloadEntry[]
  permissions: PermissionEntry[]
  dialog?: BrowserDialog | null
}

type ExtractedPage = {
  url: string
  title: string
  selectedText: string
  textSample: string
  content?: string
  contentTier?: 'semantic' | 'readability'
  pagePreview?: string
  textLength: number
  meta: Array<{ name: string; content: string }>
  headings: Array<{ tag: string; text: string }>
  links: Array<{ text: string; href: string }>
  media: Array<{ tag: string; src: string; alt: string }>
  jsonLd: string[]
}

type CaptureResult = {
  filePath: string
  dataUrl?: string
}

type ChatImageAttachment = {
  filePath: string
  url: string
  name: string
  mime: string
  bytes: number
}

declare global {
  interface Window {
    desktop: {
      getConfig: () => Promise<{ apiBaseUrl: string; apiToken: string }>
      fallbackConfig: { apiBaseUrl: string; apiToken: string }
      getState: () => Promise<BrowserState>
      openTab: (payload: { url?: string; profile?: string; reuseExisting?: boolean }) => Promise<{
        reused: boolean
        tab: DesktopTab
        activeTabId: string | null
        tabs: DesktopTab[]
      }>
      createTab: (payload: { url?: string; profile?: string }) => Promise<DesktopTab>
      closeTab: (tabId: string) => Promise<BrowserState>
      activateTab: (tabId: string) => Promise<DesktopTab | null>
      duplicateTab: (tabId: string) => Promise<DesktopTab>
      navigate: (payload: { tabId?: string | null; url?: string; timeoutMs?: number; extractPreview?: boolean }) => Promise<(DesktopTab & Record<string, unknown>) | null>
      goBack: () => Promise<void>
      goForward: () => Promise<void>
      reload: () => Promise<void>
      stop: () => Promise<void>
      viewPageSource: () => Promise<DesktopTab | null>
      setBounds: (bounds: {
        x: number
        y: number
        width: number
        height: number
        urlOverlay?: BrowserUrlOverlayIpcPayload | null
      }) => Promise<unknown>
      setBrowserVisibility: (visible: boolean) => Promise<boolean>
      extractPage: (options?: { tabId?: string | null; maxLength?: number }) => Promise<ExtractedPage | null>
      getSelection: () => Promise<string>
      capturePage: (payload?: { includeDataUrl?: boolean }) => Promise<CaptureResult | null>
      capturePageBuffer: () => Promise<{ dataUrl: string; width: number; height: number } | null>
      saveCroppedScreenshot: (payload: { dataUrl: string }) => Promise<CaptureResult | null>
      saveChatImage: (payload: { dataUrl: string; name?: string }) => Promise<ChatImageAttachment | null>
      saveClipboardImage: () => Promise<ChatImageAttachment | null>
      saveScreenRecording: (payload: {
        data: ArrayBuffer
        ext?: string
        preserveOriginal?: boolean
      }) => Promise<{ filePath: string; bytes: number; mime?: string; ext?: string } | null>
      printPdf: (payload?: { path?: string }) => Promise<{ filePath: string } | null>
      saveHtml: (payload?: { path?: string }) => Promise<{ filePath: string } | null>
      openDevTools: () => Promise<void>
      runJavaScript: (source: string) => Promise<unknown>
      click: (payload: { selector?: string; text?: string; clickCount?: number; tabId?: string; timeoutMs?: number }) => Promise<unknown>
      doubleClick: (payload: { selector?: string; text?: string; tabId?: string; timeoutMs?: number }) => Promise<unknown>
      hover: (payload: { selector?: string; text?: string; tabId?: string; timeoutMs?: number }) => Promise<unknown>
      scroll: (payload: { selector?: string; text?: string; x?: number; y?: number; to?: 'top' | 'bottom' | 'center'; tabId?: string; timeoutMs?: number }) => Promise<unknown>
      typeText: (payload: { selector?: string; text: string; clear?: boolean; pressEnter?: boolean; tabId?: string; timeoutMs?: number }) => Promise<unknown>
      press: (payload: { key: string; selector?: string; text?: string; ctrl?: boolean; meta?: boolean; shift?: boolean; alt?: boolean; repeat?: number; tabId?: string; timeoutMs?: number }) => Promise<unknown>
      selectOption: (payload: { selector?: string; text?: string; value?: string; label?: string; index?: number; values?: string[]; tabId?: string; timeoutMs?: number }) => Promise<unknown>
      formSnapshot: (payload?: { tabId?: string; limit?: number }) => Promise<unknown>
      waitFor: (payload: { selector?: string; text?: string; state?: string; tabId?: string; timeoutMs?: number }) => Promise<unknown>
      dialogInfo: (payload?: { tabId?: string }) => Promise<BrowserDialog | null>
      dialogAccept: (payload?: { tabId?: string; promptText?: string }) => Promise<unknown>
      dialogDismiss: (payload?: { tabId?: string }) => Promise<unknown>
      clearConsoleLog: () => Promise<{ cleared: boolean }>
      insertCss: (source: string) => Promise<string>
      setBlurTool: (active: boolean) => Promise<boolean>
      clearBlurs: () => Promise<boolean>
      setZoom: (factor: number) => Promise<DesktopTab | null>
      findInPage: (query: string) => Promise<unknown>
      stopFind: () => Promise<void>
      sendCdpCommand: (payload: { command?: string; params?: Record<string, unknown> }) => Promise<unknown>
      loadExtension: () => Promise<{ id: string; name: string } | null>
      clearStorage: () => Promise<{ cleared: boolean; profile: string } | null>
      clearGoogleAuthState: () => Promise<{ cleared: number; profile: string }>
      setPermissionPolicy: (policy: PermissionPolicy) => Promise<PermissionPolicy>
      createPopout: () => Promise<{ opened: boolean; url: string } | null>
      offscreenSnapshot: (url?: string) => Promise<CaptureResult>
      exportCookies: (payload?: { profile?: string; domains?: string[] }) => Promise<{
        profile: string
        domains: string[]
        cookies: Array<{
          name: string
          value: string
          domain: string
          path: string
          secure: boolean
          httpOnly: boolean
          session: boolean
          hostOnly?: boolean
          sameSite?: string
          expirationDate?: number
        }>
        cookieCount: number
        at: string
      }>
      captureInnertube: (payload: { url: string; profile?: string; timeoutMs?: number }) => Promise<{
        profile: string
        target: string
        finalUrl: string
        playerResponse: Record<string, unknown> | null
        pageData: Record<string, unknown> | null
        capturedAt: string
        warnings: Array<{ code: string; message: string }>
      }>
      setRequestControls: (controls: RequestControls) => Promise<RequestControls>
      openExternal: (url: string) => Promise<void>
      openPath: (filePath: string) => Promise<string>
      showItemInFolder: (filePath: string) => Promise<boolean>
      chooseCodexWorkspace: () => Promise<{ path: string; name: string } | null>
      submitDisplayPickResult: (sourceId: string | null) => Promise<boolean>
      onState: (callback: (state: BrowserState) => void) => () => void
      onNetwork: (callback: (entry: NetworkEntry) => void) => () => void
      onConsole: (callback: (entry: ConsoleEntry) => void) => () => void
      onFindShortcut: (callback: (payload: { tabId?: string | null }) => void) => () => void
      onDownload: (callback: (entry: DownloadEntry) => void) => () => void
      onPermission: (callback: (entry: PermissionEntry) => void) => () => void
      onDisplayPickRequest: (
        callback: (payload: { sources: Array<{ id: string; name: string; preview: string }> }) => void,
      ) => () => void
      onUrlOverlayPick: (callback: (payload: { url: string }) => void) => () => void
      onUrlOverlayRemove: (callback: (payload: { url: string }) => void) => () => void
      onUrlOverlayDismiss: (callback: () => void) => () => void
    }
  }
}

export {}
