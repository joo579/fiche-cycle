// Pont sécurisé entre la fenêtre et le programme
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('fiche', {
  isDesktop: true,
  minimize: () => ipcRenderer.invoke('win:min'),
  maximize: () => ipcRenderer.invoke('win:max'),
  close: () => ipcRenderer.invoke('win:close'),
  loadSync: () => ipcRenderer.sendSync('data:loadSync'),
  save: (data) => ipcRenderer.invoke('data:save', data),
  version: () => ipcRenderer.invoke('app:version'),
  onUpdate: (cb) => ipcRenderer.on('upd:status', (_e, msg) => cb(msg)),
  installUpdate: () => ipcRenderer.invoke('upd:install'),
  checkUpdate: () => ipcRenderer.invoke('upd:check')
});
