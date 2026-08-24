const { app, BrowserWindow, ipcMain, shell, net } = require('electron');
const path = require('path');
const { fork } = require('child_process');

let mainWindow = null;
let serverProcess = null;
const SERVER_PORT = process.env.PORT || 3001;
const SERVER_URL = `http://127.0.0.1:${SERVER_PORT}`;

function startBackendServer() {
  return new Promise((resolve) => {
    const req = net.request(`${SERVER_URL}/api/health`);
    req.on('response', (res) => {
      if (res.statusCode === 200) {
        console.log(`[V2 Electron] Servidor local já ativo na porta ${SERVER_PORT}.`);
        resolve();
      } else {
        spawnLocalServer(resolve);
      }
    });
    req.on('error', () => {
      spawnLocalServer(resolve);
    });
    req.end();
  });
}

function spawnLocalServer(callback) {
  const serverPath = path.join(__dirname, '..', 'server', 'index.js');
  console.log(`[V2 Electron] Inicializando backend embutido: ${serverPath}...`);

  serverProcess = fork(serverPath, [], {
    env: { ...process.env, PORT: SERVER_PORT, NODE_ENV: 'production' },
    stdio: 'ignore'
  });

  let attempts = 0;
  const interval = setInterval(() => {
    attempts++;
    const req = net.request(`${SERVER_URL}/api/health`);
    req.on('response', (res) => {
      if (res.statusCode === 200) {
        clearInterval(interval);
        console.log(`[V2 Electron] Servidor embutido pronto em ${SERVER_URL}`);
        callback();
      }
    });
    req.on('error', () => {
      if (attempts >= 40) {
        clearInterval(interval);
        console.warn('[V2 Electron] Timeout ao aguardar backend embutido.');
        callback();
      }
    });
    req.end();
  }, 250);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1080,
    minHeight: 720,
    frame: false, // Notion Frameless Minimalist
    backgroundColor: '#191919',
    show: false,
    title: 'Gabarito.AI V2 — Workspace Minimalista de Estudo',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });

  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;

  if (isDev && process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadURL(SERVER_URL);
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('maximize', () => {
    mainWindow.webContents.send('window:maximized-change', true);
  });

  mainWindow.on('unmaximize', () => {
    mainWindow.webContents.send('window:maximized-change', false);
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// IPC Handlers
ipcMain.on('window:minimize', () => {
  if (mainWindow) mainWindow.minimize();
});

ipcMain.on('window:maximize', () => {
  if (mainWindow) {
    if (mainWindow.isMaximized()) mainWindow.unmaximize();
    else mainWindow.maximize();
  }
});

ipcMain.on('window:unmaximize', () => {
  if (mainWindow) mainWindow.unmaximize();
});

ipcMain.on('window:close', () => {
  if (mainWindow) mainWindow.close();
});

ipcMain.handle('window:isMaximized', () => {
  return mainWindow ? mainWindow.isMaximized() : false;
});

ipcMain.on('shell:openExternal', (_event, url) => {
  if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
    shell.openExternal(url);
  }
});

ipcMain.handle('system:checkConnectivity', async () => {
  try {
    const res = await fetch('https://clients3.google.com/generate_204', { signal: AbortSignal.timeout(2000) });
    return res.status === 204;
  } catch {
    return false;
  }
});

app.whenReady().then(async () => {
  await startBackendServer();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (serverProcess) {
    try { serverProcess.kill('SIGINT'); } catch {}
  }
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
