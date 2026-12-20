// 트랙 분리기 — macOS 데스크톱 셸 (Electron)
const { app, BrowserWindow, protocol, shell, Menu, dialog, ipcMain, systemPreferences, nativeTheme, Notification } = require('electron');
const path = require('path');
const fs = require('fs');
const fsp = fs.promises;

const isMac = process.platform === 'darwin';
app.setName('트랙 분리기');
if (process.platform === 'win32') app.setAppUserModelId('app.tracksplitter.desktop');

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true } },
]);

const ROOT = path.join(__dirname, 'app');
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.wasm': 'application/wasm', '.png': 'image/png', '.svg': 'image/svg+xml',
};

let win = null;
let state = { loaded: false, canPlay: false, canExport: false, canExportAll: false, files: 0 };

const accentHex = () => {
  try { const c = systemPreferences.getAccentColor?.(); return c ? '#' + c.slice(0, 6) : null; } catch { return null; }
};
const send = (cmd) => win?.webContents.send('menu', cmd);
const openDialog = () => win?.webContents.executeJavaScript("document.getElementById('file').click()", true);

function buildMenu() {
  const L = state.loaded, P = state.canPlay;
  // registerAccelerator:false → 단축키를 메뉴에 표시만 하고 입력은 화면이 처리 (텍스트 입력과 충돌 방지)
  const show = (label, accelerator, cmd, enabled = true) => ({ label, accelerator, registerAccelerator: false, enabled, click: () => send(cmd) });
  const template = [
    ...(isMac ? [{ role: 'appMenu', label: '트랙 분리기', submenu: [
      { role: 'about', label: '트랙 분리기에 관하여' }, { type: 'separator' },
      { role: 'services', label: '서비스' }, { type: 'separator' },
      { role: 'hide', label: '트랙 분리기 가리기' }, { role: 'hideOthers', label: '기타 가리기' }, { role: 'unhide', label: '모두 보기' },
      { type: 'separator' }, { role: 'quit', label: '트랙 분리기 종료' },
    ] }] : []),
    { label: '파일', submenu: [
      { label: '열기…', accelerator: 'CmdOrCtrl+O', click: openDialog },
      { type: 'separator' },
      { label: '이 파일 내보내기…', accelerator: 'CmdOrCtrl+E', enabled: state.canExport, click: () => send('export') },
      { label: '대기열 모두 내보내기…', accelerator: 'CmdOrCtrl+Shift+E', enabled: state.canExportAll, click: () => send('exportAll') },
      { type: 'separator' },
      { role: 'close', label: '윈도우 닫기' },
    ] },
    { label: '편집', submenu: [
      { role: 'undo', label: '실행 취소' }, { role: 'redo', label: '실행 복귀' }, { type: 'separator' },
      { role: 'cut', label: '오려두기' }, { role: 'copy', label: '복사하기' }, { role: 'paste', label: '붙여넣기' }, { role: 'selectAll', label: '전체 선택' },
    ] },
    { label: '재생', submenu: [
      show('재생/일시 정지', 'Space', 'play', P),
      show('구간 재생', 'Shift+Space', 'playRange', P),
      { type: 'separator' },
      show('한 프레임 뒤로', ',', 'frameBack', L), show('한 프레임 앞으로', '.', 'frameFwd', L),
      show('이전 키프레임', '[', 'kfPrev', L), show('다음 키프레임', ']', 'kfNext', L),
      { type: 'separator' },
      show('시작점 설정', 'I', 'setIn', L), show('끝점 설정', 'O', 'setOut', L), show('구간 해제', 'X', 'clear', L),
      { type: 'separator' },
      show('시작점으로 이동', 'Shift+I', 'goIn', L), show('끝점으로 이동', 'Shift+O', 'goOut', L),
      { type: 'separator' },
      show('이전 파일', 'Up', 'prevFile', state.files > 1), show('다음 파일', 'Down', 'nextFile', state.files > 1),
    ] },
    { label: '보기', submenu: [
      { label: '대기열 보기/가리기', accelerator: isMac ? 'Ctrl+Cmd+S' : 'Ctrl+Shift+S', click: () => send('queue') },
      { label: '인스펙터 보기/가리기', accelerator: isMac ? 'Alt+Cmd+I' : 'Ctrl+Alt+I', click: () => send('inspector') },
      { type: 'separator' },
      { role: 'togglefullscreen', label: '전체 화면으로 전환' },
      ...(app.isPackaged ? [] : [{ type: 'separator' }, { role: 'toggleDevTools' }]),
    ] },
    { role: 'windowMenu', label: '윈도우' },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// Windows: 제목 표시줄을 숨기고 툴바 오른쪽에 창 버튼을 그린다 (색은 툴바와 맞춤)
const overlay = () => nativeTheme.shouldUseDarkColors
  ? { color: '#262626', symbolColor: '#ffffff', height: 52 }
  : { color: '#ececec', symbolColor: '#1a1a1a', height: 52 };

function createWindow() {
  win = new BrowserWindow({
    width: 1440, height: 880, minWidth: 1040, minHeight: 620,
    title: '트랙 분리기', show: false,
    ...(isMac ? {
      titleBarStyle: 'hiddenInset', trafficLightPosition: { x: 20, y: 18 },
      vibrancy: 'sidebar', visualEffectState: 'followWindow', backgroundColor: '#00000000',
    } : { titleBarStyle: 'hidden', titleBarOverlay: overlay(), backgroundColor: nativeTheme.shouldUseDarkColors ? '#262626' : '#ececec', icon: path.join(ROOT, 'favicon.png') }),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false },
  });
  win.once('ready-to-show', () => win.show());
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://')) { e.preventDefault(); if (/^https:/.test(url)) shell.openExternal(url); } });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.on('closed', () => { win = null; });
  win.loadURL('app://local/index.html');
}

// ---------- IPC ----------
ipcMain.handle('accent', () => accentHex());
ipcMain.on('represent', (_e, p) => { if (win && p) { win.setRepresentedFilename?.(p); win.setTitle(path.basename(p)); app.addRecentDocument?.(p); } });
ipcMain.on('menu-state', (_e, s) => {
  const next = { loaded: !!s.loaded, canPlay: !!s.canPlay, canExport: !!s.canExport, canExportAll: !!s.canExportAll, files: s.files | 0 };
  if (JSON.stringify(next) !== JSON.stringify(state)) { state = next; buildMenu(); }
});
const startDir = (dir) => (dir && fs.existsSync(dir) ? dir : app.getPath(isMac ? 'movies' : 'videos'));
// 자동 테스트용: TS_TEST_OUT 이 있으면 대화상자 없이 그 폴더를 쓴다
const TEST_OUT = process.env.TS_TEST_OUT;
ipcMain.handle('choose-save', async (_e, dir, name) => {
  if (TEST_OUT) return path.join(TEST_OUT, name);
  const ext = path.extname(name).slice(1);
  const r = await dialog.showSaveDialog(win, {
    title: '내보내기', buttonLabel: '저장', defaultPath: path.join(startDir(dir), name),
    filters: ext ? [{ name: ext.toUpperCase(), extensions: [ext] }] : [], properties: ['createDirectory', 'showOverwriteConfirmation'],
  });
  return r.canceled ? null : r.filePath;
});
ipcMain.handle('choose-dir', async (_e, dir) => {
  if (TEST_OUT) return TEST_OUT;
  const r = await dialog.showOpenDialog(win, {
    title: '저장할 폴더 선택', buttonLabel: '여기에 저장', message: '내보낼 파일들을 저장할 폴더를 고르세요.',
    defaultPath: startDir(dir), properties: ['openDirectory', 'createDirectory'],
  });
  return r.canceled ? null : r.filePaths[0];
});
ipcMain.handle('unique-path', (_e, dir, name, taken) => {
  const ext = path.extname(name), stem = name.slice(0, name.length - ext.length);
  let p = path.join(dir, name);
  for (let i = 2; fs.existsSync(p) || taken.includes(p); i++) p = path.join(dir, `${stem} ${i}${ext}`);
  return p;
});
ipcMain.handle('write', async (_e, p, data) => { await fsp.writeFile(p, Buffer.from(data.buffer, data.byteOffset, data.byteLength)); return true; });
ipcMain.on('reveal', (_e, p) => { if (p) shell.showItemInFolder(p); });
ipcMain.on('notify', (_e, title, body) => {
  if (win?.isFocused() || !Notification.isSupported()) return;
  new Notification({ title, body, silent: false }).show();
});

// ---------- app lifecycle ----------
if (!app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

app.whenReady().then(() => {
  if (process.env.TS_THEME) nativeTheme.themeSource = process.env.TS_THEME;
  protocol.handle('app', async (req) => {
    let p = decodeURIComponent(new URL(req.url).pathname);
    if (p === '/' || p === '') p = '/index.html';
    const fp = path.normalize(path.join(ROOT, p));
    if (!fp.startsWith(ROOT + path.sep)) return new Response('Forbidden', { status: 403 });
    try {
      const data = await fsp.readFile(fp);
      return new Response(data, { headers: { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' } });
    } catch { return new Response('Not found', { status: 404 }); }
  });
  app.setAboutPanelOptions?.({ applicationName: '트랙 분리기', applicationVersion: app.getVersion(), copyright: 'FFmpeg (GPL) · Mediabunny (MPL-2.0) · Electron (MIT)' });
  buildMenu();
  createWindow();
  if (isMac) systemPreferences.on?.('accent-color-changed', () => win?.webContents.send('accent', accentHex()));
  else {
    nativeTheme.on('updated', () => { try { win?.setTitleBarOverlay(overlay()); } catch {} });
    systemPreferences.on?.('accent-color-changed', () => win?.webContents.send('accent', accentHex()));
  }
  app.on('activate', () => { if (!win) createWindow(); });
});

app.on('window-all-closed', () => app.quit());
