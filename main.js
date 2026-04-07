const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, 'icone.ico'), // certifique-se de que o ícone existe
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Começa sempre pela tela de login
  win.loadFile('index.html');
  
  // Remove a barra de menu padrão (opcional, para parecer um App)
  // win.setMenu(null);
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