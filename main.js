const { app, BrowserWindow, dialog } = require('electron');
const path = require('path');
// Importa o módulo de atualização automática. Este módulo será adicionado como
// dependência no package.json para permitir que o aplicativo verifique e baixe
// novas versões hospedadas no repositório do GitHub.
const { autoUpdater } = require('electron-updater');

// Armazena a referência da janela principal em nível de módulo para que as
// mensagens de diálogo possam ser exibidas em qualquer evento de atualização.
let mainWindow;

/**
 * Cria a janela principal do aplicativo. A janela é armazenada em uma
 * variável global para que o autoUpdater consiga exibir diálogos de
 * confirmação quando uma atualização estiver disponível ou após o download.
 */
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, 'icone.ico'), // certifique-se de que o ícone existe
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Sempre começa pela tela de login
  mainWindow.loadFile('index.html');
  
  // Remove a barra de menu padrão (opcional, para parecer um App)
  // mainWindow.setMenu(null);
}

/**
 * Configura os eventos do atualizador automático. Os eventos mais importantes
 * são disparados quando uma atualização é encontrada, quando ocorre algum
 * erro, durante o download e após o término do download. Para uma
 * experiência amigável, exibimos diálogos informando o usuário e pedindo
 * confirmação antes de reiniciar para instalar a nova versão.
 */
function setupAutoUpdater() {
  // Baixa a atualização assim que ela for encontrada
  autoUpdater.autoDownload = true;
  // Instala a atualização automaticamente quando o app for fechado. Mesmo assim,
  // pedimos confirmação ao usuário após o download via update-downloaded.
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on('update-available', (info) => {
    // Exibe um popup avisando que uma nova versão está sendo baixada
    if (mainWindow) {
      dialog.showMessageBox(mainWindow, {
        type: 'info',
        title: 'Atualização disponível',
        message: `Uma nova versão (${info?.version}) está disponível. O download será iniciado automaticamente e você será avisado quando estiver pronta para instalar.`
      });
    }
  });

  autoUpdater.on('update-not-available', () => {
  // Nenhuma atualização foi encontrada. Este evento é silencioso por padrão.
    console.log('Nenhuma atualização disponível no momento.');
  });

  autoUpdater.on('error', (err) => {
    console.error('Erro durante o processo de atualização:', err);
    if (mainWindow) {
      dialog.showErrorBox('Erro de Atualização', `Ocorreu um erro ao verificar ou baixar a atualização: ${err == null ? "erro desconhecido" : err.message}`);
    }
  });

  autoUpdater.on('download-progress', (progress) => {
    // Loga o progresso de download no console. Caso queira, é possível atualizar uma barra de progresso UI aqui.
    const percent = Math.round(progress?.percent || 0);
    console.log(`Baixando atualização: ${percent}%`);
  });

  autoUpdater.on('update-downloaded', async (info) => {
    // Pergunta ao usuário se deseja reiniciar agora para instalar a atualização.
    if (!mainWindow) return;
    const result = await dialog.showMessageBox(mainWindow, {
      type: 'question',
      buttons: ['Atualizar agora', 'Depois'],
      defaultId: 0,
      cancelId: 1,
      title: 'Atualização pronta',
      message: `A versão ${info?.version} foi baixada. Deseja reiniciar o aplicativo agora para instalar a atualização?`
    });

    if (result.response === 0) {
      // Fecha o aplicativo e instala a atualização
      autoUpdater.quitAndInstall();
    }
  });

  // Inicia a verificação de atualizações. Este método irá procurar por
  // versões mais recentes no repositório configurado em package.json.
  autoUpdater.checkForUpdatesAndNotify();
}

app.whenReady().then(() => {
  createWindow();
  setupAutoUpdater();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
