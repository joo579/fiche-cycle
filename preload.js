// Pont sécurisé entre la fenêtre et le programme
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('fiche', {
  isDesktop: true,
  loadSync: () => ipcRenderer.sendSync('data:loadSync'),
  save: (data) => ipcRenderer.invoke('data:save', data),
  version: () => ipcRenderer.invoke('app:version'),
  onUpdate: (cb) => ipcRenderer.on('upd:status', (_e, msg) => cb(msg)),
  installUpdate: () => ipcRenderer.invoke('upd:install'),
  checkUpdate: () => ipcRenderer.invoke('upd:check')
});
