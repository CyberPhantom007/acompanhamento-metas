const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // 🔧 CORREÇÃO IMPORTANTE:
  // Ao empacotar com Electron Builder, __dirname muda.
  // Por isso garantimos que o index.html seja encontrado tanto em modo dev quanto build.
  const indexPath = path.join(app.isPackaged ? process.resourcesPath : __dirname, 'index.html');

  if (fs.existsSync(indexPath)) {
    win.loadFile(indexPath);
  } else {
    console.error("❌ index.html não encontrado em:", indexPath);
  }

  // win.webContents.openDevTools(); // (opcional)
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
