import { app, BrowserWindow } from 'electron'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.whenReady().then(async () => {
  await createWindow()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

async function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false, // Security: keep false
      contextIsolation: true, // Security: keep true
    },
  })

  const isDevEnv = process.env.NODE_ENV === 'development'
  const htmlIndexPath = path.join(
    __dirname,
    isDevEnv ? '../index.html' : 'index.html'
  )

  await win.loadFile(htmlIndexPath)

  // Open DevTools in development
  if (process.env.NODE_ENV === 'development')
    win.webContents.openDevTools()
}
