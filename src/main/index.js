const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const vaultManager = require('../vault/vaultManager');

function createWindow() {
    const win = new BrowserWindow({
        width: 900,
        height: 600,
        icon: path.join(__dirname, '..', '..', 'build', 'icon.ico'),
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
        },
    });

    if (app.isPackaged) {
        win.loadFile(path.join(__dirname, '..', '..', 'renderer', 'dist', 'index.html'));
    } else {
        win.loadURL('http://localhost:5173');
    }
}

ipcMain.handle('vault:open', (event, masterPassword) => {
    return vaultManager.openVault(masterPassword);
});

ipcMain.handle('vault:create', (event, masterPassword) => {
    return vaultManager.createVault(masterPassword);
});

ipcMain.handle('vault:addEntry', (event, masterPassword, entryInput) => {
    return vaultManager.addEntry(masterPassword, entryInput);
});

ipcMain.handle('vault:updateEntry', (event, masterPassword, id, updates) => {
    return vaultManager.updateEntry(masterPassword, id, updates);
});

ipcMain.handle('vault:deleteEntry', (event, masterPassword, id) => {
    return vaultManager.deleteEntry(masterPassword, id);
});

ipcMain.handle('vault:exists', () => {
    return vaultManager.vaultExists();
});

app.whenReady().then(createWindow);