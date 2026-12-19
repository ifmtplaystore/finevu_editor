// 렌더러에 macOS 기능을 안전하게 노출한다 (contextIsolation)
const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('mac', {
  platform: process.platform,
  accent: () => ipcRenderer.invoke('accent'),
  onAccent: (cb) => ipcRenderer.on('accent', (_e, c) => cb(c)),
  pathFor: (file) => { try { return webUtils.getPathForFile(file) || ''; } catch { return ''; } },
  represent: (p) => ipcRenderer.send('represent', p),
  chooseSave: (dir, name) => ipcRenderer.invoke('choose-save', dir, name),
  chooseDir: (dir) => ipcRenderer.invoke('choose-dir', dir),
  uniquePath: (dir, name, taken) => ipcRenderer.invoke('unique-path', dir, name, taken || []),
  write: (p, data) => ipcRenderer.invoke('write', p, data),
  reveal: (p) => ipcRenderer.send('reveal', p),
  notify: (title, body) => ipcRenderer.send('notify', title, body),
  menuState: (s) => ipcRenderer.send('menu-state', s),
  onMenu: (cb) => ipcRenderer.on('menu', (_e, cmd) => cb(cmd)),
});
