const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('vaultAPI', {
    openVault: (masterPassword) => ipcRenderer.invoke('vault:open', masterPassword),
    createVault: (masterPassword) => ipcRenderer.invoke('vault:create', masterPassword),
    addEntry: (masterPassword, entryInput) => ipcRenderer.invoke('vault:addEntry', masterPassword, entryInput),
    updateEntry: (masterPassword, id, updates) => ipcRenderer.invoke('vault:updateEntry', masterPassword, id, updates),
    deleteEntry: (masterPassword, id) => ipcRenderer.invoke('vault:deleteEntry', masterPassword, id),
    vaultExists: () => ipcRenderer.invoke('vault:exists'),
});