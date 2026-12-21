






const HOST_MATCHES = [
  'https://moviestarplanet2.com/*',
  'https://*.moviestarplanet2.com/*',
];

const PACK = {
  app: 'app.js',
  spoof: 'spoof.js',
  boot: 'boot.js',
  seed: 'seed.js',
  d1: 'd1.json',
  d2: 'd2.json',
  d3: 'd3.json',
};

const ID_ISO = 'cs-iso';
const ID_MAIN = 'cs-main';
const ID_SEED = 'cs-s0';
const ID_SPOOF = 'cs-spoof';

let SPOOF_FILES = [PACK.spoof];
let MAIN_FILES = [PACK.app];
let ISO_FILES = [PACK.boot];
let SEED_FILES = [PACK.seed];
let _layoutReady = null;

async function resolvePackLayout() {
  if (_layoutReady) return _layoutReady;
  _layoutReady = (async () => {
    try {
      const r = await fetch(chrome.runtime.getURL(PACK.app));
      if (r.ok) {
        SPOOF_FILES = [PACK.spoof];
        MAIN_FILES = [PACK.app];
        ISO_FILES = [PACK.boot];
        SEED_FILES = [PACK.seed];
        return 'flat';
      }
    } catch {}
    SPOOF_FILES = [`dist/${PACK.spoof}`];
    MAIN_FILES = [`dist/${PACK.app}`];
    ISO_FILES = [`dist/${PACK.boot}`];
    SEED_FILES = [`dist/${PACK.seed}`];
    return 'dist';
  })();
  return _layoutReady;
}

async function _registerAllOnce() {
  try { await resolvePackLayout(); } catch {}
  try {
    await chrome.scripting.unregisterContentScripts({
      ids: [ID_ISO, ID_MAIN, ID_SEED, ID_SPOOF],
    });
  } catch {}

  try {
    await chrome.scripting.registerContentScripts([{
      id: ID_SPOOF,
      matches: HOST_MATCHES,
      js: SPOOF_FILES,
      runAt: 'document_start',
      allFrames: true,
      persistAcrossSessions: true,
      world: 'MAIN',
    }]);
  } catch {}

  try {
    await chrome.scripting.registerContentScripts([{
      id: ID_SEED,
      matches: HOST_MATCHES,
      js: SEED_FILES,
      runAt: 'document_start',
      allFrames: true,
      persistAcrossSessions: true,
      world: 'MAIN',
    }]);
  } catch {}

  try {
    await chrome.scripting.registerContentScripts([{
      id: ID_ISO,
      matches: HOST_MATCHES,
      js: ISO_FILES,
      runAt: 'document_start',
      allFrames: true,
      persistAcrossSessions: true,
    }]);
  } catch {}

  try {
    await chrome.scripting.registerContentScripts([{
      id: ID_MAIN,
      matches: HOST_MATCHES,
      js: MAIN_FILES,
      runAt: 'document_start',
      allFrames: true,
      persistAcrossSessions: true,
      world: 'MAIN',
    }]);
  } catch {}
}

let _regChain = Promise.resolve();
function registerAll() {
  _regChain = _regChain.then(() => _registerAllOnce()).catch(() => {});
  return _regChain;
}

const _dbgAttached = new Set();

async function _dbgAttach(tabId) {
  if (_dbgAttached.has(tabId)) return true;
  await chrome.debugger.attach({ tabId }, '1.3');
  _dbgAttached.add(tabId);
  return true;
}

async function _dbgDetach(tabId) {
  try { await chrome.debugger.detach({ tabId }); } catch {}
  _dbgAttached.delete(tabId);
  return true;
}

async function _dbgSend(tabId, method, params) {
  return chrome.debugger.sendCommand({ tabId }, method, params || {});
}

async function _cdpBringFront(tabId) {
  try { await _dbgSend(tabId, 'Page.bringToFront'); } catch {}
}

async function _cdpClick(tabId, x, y) {
  const cx = Math.round(Number(x));
  const cy = Math.round(Number(y));
  if (!Number.isFinite(cx) || !Number.isFinite(cy)) throw new Error('bad coords');
  const fresh = !_dbgAttached.has(tabId);
  await _dbgAttach(tabId);
  if (fresh) await new Promise(r => setTimeout(r, 350));
  await _cdpBringFront(tabId);
  await _dbgSend(tabId, 'Input.dispatchMouseEvent', {
    type: 'mouseMoved', x: cx, y: cy, button: 'none', buttons: 0, pointerType: 'mouse',
  });
  await _dbgSend(tabId, 'Input.dispatchMouseEvent', {
    type: 'mousePressed', x: cx, y: cy, button: 'left', buttons: 1, clickCount: 1, pointerType: 'mouse',
  });
  await new Promise(r => setTimeout(r, 45));
  await _dbgSend(tabId, 'Input.dispatchMouseEvent', {
    type: 'mouseReleased', x: cx, y: cy, button: 'left', buttons: 0, clickCount: 1, pointerType: 'mouse',
  });
  return true;
}

function _cdpKeyInfo(ch) {
  if (ch === '\n' || ch === '\r') return { key: 'Enter', code: 'Enter', vk: 13, text: '\r' };
  if (ch === '\t') return { key: 'Tab', code: 'Tab', vk: 9, text: '\t' };
  if (ch === ' ') return { key: ' ', code: 'Space', vk: 32, text: ' ' };
  const up = ch.toUpperCase();
  if (up >= 'A' && up <= 'Z') return { key: ch, code: 'Key' + up, vk: up.charCodeAt(0), text: ch };
  if (ch >= '0' && ch <= '9') return { key: ch, code: 'Digit' + ch, vk: ch.charCodeAt(0), text: ch };
  return { key: ch, code: '', vk: 0, text: ch };
}

async function _cdpType(tabId, text) {
  const str = String(text == null ? '' : text);
  if (!str) return true;
  const fresh = !_dbgAttached.has(tabId);
  await _dbgAttach(tabId);
  if (fresh) await new Promise(r => setTimeout(r, 300));
  await _cdpBringFront(tabId);
  for (const ch of str) {
    const k = _cdpKeyInfo(ch);
    const down = { type: 'keyDown', key: k.key, text: k.text, unmodifiedText: k.text, windowsVirtualKeyCode: k.vk, nativeVirtualKeyCode: k.vk };
    if (k.code) down.code = k.code;
    try { await _dbgSend(tabId, 'Input.dispatchKeyEvent', down); } catch (e) {}
    if (k.vk) {
      const upEv = { type: 'keyUp', key: k.key, windowsVirtualKeyCode: k.vk, nativeVirtualKeyCode: k.vk };
      if (k.code) upEv.code = k.code;
      try { await _dbgSend(tabId, 'Input.dispatchKeyEvent', upEv); } catch (e) {}
    }
    await new Promise(r => setTimeout(r, 22));
  }
  return true;
}

async function _cdpClear(tabId) {
  const fresh = !_dbgAttached.has(tabId);
  await _dbgAttach(tabId);
  if (fresh) await new Promise(r => setTimeout(r, 300));
  await _cdpBringFront(tabId);
  try {
    await _dbgSend(tabId, 'Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'a', code: 'KeyA', windowsVirtualKeyCode: 65, nativeVirtualKeyCode: 65, modifiers: 2 });
    await _dbgSend(tabId, 'Input.dispatchKeyEvent', { type: 'keyUp', key: 'a', code: 'KeyA', windowsVirtualKeyCode: 65, nativeVirtualKeyCode: 65, modifiers: 2 });
    await new Promise(r => setTimeout(r, 40));
    await _dbgSend(tabId, 'Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Backspace', code: 'Backspace', windowsVirtualKeyCode: 8, nativeVirtualKeyCode: 8 });
    await _dbgSend(tabId, 'Input.dispatchKeyEvent', { type: 'keyUp', key: 'Backspace', code: 'Backspace', windowsVirtualKeyCode: 8, nativeVirtualKeyCode: 8 });
    await new Promise(r => setTimeout(r, 60));
  } catch (e) {}
  return true;
}

async function _cdpProbe(tabId, rect) {
  const r = rect && typeof rect === 'object' ? rect : {};
  const x = Math.max(0, Number(r.x) || 0), y = Math.max(0, Number(r.y) || 0);
  const w = Math.max(8, Number(r.w || r.width) || 8), h = Math.max(8, Number(r.h || r.height) || 8);
  const fresh = !_dbgAttached.has(tabId);
  await _dbgAttach(tabId);
  if (fresh) await new Promise(r2 => setTimeout(r2, 300));
  const res = await _dbgSend(tabId, 'Page.captureScreenshot', {
    format: 'jpeg', quality: 35, fromSurface: true, captureBeyondViewport: false,
    clip: { x: Math.round(x), y: Math.round(y), width: Math.round(w), height: Math.round(h), scale: 1 },
  });
  if (!res || !res.data) return { ok: false, error: 'no-shot' };
  try {
    const bin = atob(res.data); const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    let lum = null, avg = null;
    try {
      const bmp = await createImageBitmap(new Blob([u], { type: 'image/jpeg' }));
      const oc = new OffscreenCanvas(8, 8); const ctx = oc.getContext('2d'); ctx.drawImage(bmp, 0, 0, 8, 8);
      const d = ctx.getImageData(0, 0, 8, 8).data; let sr = 0, sg = 0, sb = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { sr += d[i]; sg += d[i + 1]; sb += d[i + 2]; n++; }
      avg = [Math.round(sr / n), Math.round(sg / n), Math.round(sb / n)];
      lum = Math.round((0.299 * sr + 0.587 * sg + 0.114 * sb) / n);
    } catch (e) {}
    return { ok: true, via: 'cdp', avg, lum };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
}

chrome.debugger.onDetach.addListener(source => {
  if (source && typeof source.tabId === 'number') _dbgAttached.delete(source.tabId);
});

const _coreInjectedTabs = new Set();

async function injectHeavyCore(tabId, reason) {
  if (!tabId) return { ok: false, error: 'no_tab' };
  if (_coreInjectedTabs.has(tabId)) return { ok: true, already: true };
  try { await resolvePackLayout(); } catch {}
  try {
    await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      files: SPOOF_FILES,
      world: 'MAIN',
    });
  } catch {}
  try {
    await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      files: MAIN_FILES,
      world: 'MAIN',
    });
    _coreInjectedTabs.add(tabId);
    return { ok: true, reason: reason || 'play' };
  } catch (err) {
    return { ok: false, error: String(err?.message || err) };
  }
}

async function injectIntoTab(tab) {
  if (!tab?.id || !/^https:\/\/([a-z0-9-]+\.)?moviestarplanet2\.com\//i.test(tab.url || '')) return;
  try { await resolvePackLayout(); } catch {}
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id, allFrames: true },
      files: SPOOF_FILES,
      world: 'MAIN',
    });
  } catch {}
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id, allFrames: true },
      files: SEED_FILES,
      world: 'MAIN',
    });
  } catch {}
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id, allFrames: true },
      files: ISO_FILES,
    });
  } catch {}
  try { await injectHeavyCore(tab.id, 'action'); } catch {}
}

try {
  chrome.tabs.onUpdated.addListener((tabId, info) => {
    if (info?.status === 'loading') _coreInjectedTabs.delete(tabId);
  });
  chrome.tabs.onRemoved.addListener(tabId => {
    _coreInjectedTabs.delete(tabId);
    _dbgAttached.delete(tabId);
  });
} catch {}

chrome.action?.onClicked?.addListener(injectIntoTab);

chrome.runtime.onInstalled.addListener(() => { registerAll(); });
chrome.runtime.onStartup.addListener(() => { registerAll(); });
try {
  chrome.storage.local.get('xbSpoofCfg').then(o => { if (o && o.xbSpoofCfg && o.xbSpoofCfg.on) xbSpoofApply(o.xbSpoofCfg); }).catch(() => {});
} catch (e) {}
registerAll();

const _jsonCache = new Map();

async function _fetchPackText(name) {
  const key = String(name || '').toLowerCase();
  if (!['d1', 'd2', 'd3'].includes(key)) throw new Error('unknown-pack');
  const url = chrome.runtime.getURL(PACK[key]);
  const r = await fetch(url);
  if (!r.ok) throw new Error(`pack-${key}-${r.status}`);
  return r.text();
}

async function _readJSON(name) {
  const key = String(name || '').toLowerCase();
  if (_jsonCache.has(key)) return _jsonCache.get(key);
  const text = await _fetchPackText(key);
  const data = JSON.parse(text);
  _jsonCache.set(key, data);
  return data;
}

async function _yieldUi(ms = 60) {
  return new Promise(r => setTimeout(r, ms));
}

async function _warmD3Background() {
  if (_jsonCache.has('d3')) return true;
  await _readJSON('d3');
  return true;
}

function _d3Cached() {
  return _jsonCache.has('d3');
}

function _homesLight(homes) {
  if (!Array.isArray(homes)) return [];
  return homes.map(h => ({
    name: h?.name,
    bundled: true,
    hasBson: !!(h?.bson_data && String(h.bson_data).length),
    hasImg: !!(h?.img && String(h.img).length),
    img: '',
  }));
}

async function _homeFullByName(name) {
  const key = String(name || '').trim();
  if (!key) return null;
  const homes = await _readJSON('d1');
  if (!Array.isArray(homes)) return null;
  const hit = homes.find(h => h && h.name === key);
  if (!hit) return null;
  return {
    name: hit.name,
    img: typeof hit.img === 'string' ? hit.img : '',
    bson_data: typeof hit.bson_data === 'string' ? hit.bson_data : '',
    bundled: true,
  };
}

let xbImgIndex = null;
const xbImgChunks = new Map();
const xbImgPackCache = new Map();
async function xbPackImage(key) {
  try {
    if (xbImgPackCache.has(key)) return xbImgPackCache.get(key);
    if (!xbImgIndex) {
      const r = await fetch(chrome.runtime.getURL('img-index.json'));
      if (!r.ok) return null;
      xbImgIndex = await r.json();
    }
    const ci = xbImgIndex[key];
    if (ci == null) return null;
    let chunk = xbImgChunks.get(ci);
    if (!chunk) {
      const r2 = await fetch(chrome.runtime.getURL('img' + (ci + 1) + '.json'));
      if (!r2.ok) return null;
      chunk = await r2.json();
      xbImgChunks.set(ci, chunk);
      self.__xbImgChunks = xbImgChunks;
    }
    const data = chunk[key] || null;
    if (data) {
      xbImgPackCache.set(key, data);
      if (xbImgPackCache.size > 800) xbImgPackCache.clear();
    }
    return data;
  } catch (err) { return null; }
}
let xbRemoteImgChain = Promise.resolve();
let xbRemoteImgLastAt = 0;
const XB_REMOTE_GAP = 90;
function xbIdbOpen() {
  return new Promise((res, rej) => {
    try {
      const rq = indexedDB.open('xbImgStore', 1);
      rq.onupgradeneeded = () => { try { rq.result.createObjectStore('k'); } catch (e) {} };
      rq.onsuccess = () => res(rq.result);
      rq.onerror = () => rej(rq.error);
    } catch (e) { rej(e); }
  });
}
let xbIdbOk = true;
async function xbIdbGet(key) {
  if (!xbIdbOk) return null;
  try {
    const db = await xbIdbOpen();
    return await new Promise(res => { try { const rq = db.transaction('k', 'readonly').objectStore('k').get(key); rq.onsuccess = () => res(rq.result || null); rq.onerror = () => res(null); } catch (e) { res(null); } });
  } catch (e) { xbIdbOk = false; return null; }
}
async function xbIdbSet(key, val) {
  if (!xbIdbOk) return;
  try {
    const db = await xbIdbOpen();
    await new Promise(res => { try { const tx = db.transaction('k', 'readwrite'); tx.objectStore('k').put(val, key); tx.oncomplete = () => res(); tx.onerror = () => res(); } catch (e) { res(); } });
  } catch (e) {}
}
function xbFetchRemoteImage(href) {
  const run = async () => {
    try {
      const fails = self.__xbImgFail || (self.__xbImgFail = new Set());
      if (fails.has(href)) return { ok: false, error: 'cached-miss' };
      const waitMs = xbRemoteImgLastAt ? (XB_REMOTE_GAP - (Date.now() - xbRemoteImgLastAt)) : 0;
      if (waitMs > 0) await new Promise(r => setTimeout(r, waitMs));
      xbRemoteImgLastAt = Date.now();
      const cache = self.__xbImgCache || (self.__xbImgCache = new Map());
      if (cache.has(href)) return { ok: true, data: cache.get(href) };
      const dbKey = 'u:' + href;
      const stored = await xbIdbGet(dbKey);
      if (stored) { cache.set(href, stored); if (cache.size > 400) cache.clear(); return { ok: true, data: stored }; }
      const r = await fetch(href, { cache: 'force-cache', credentials: 'omit' });
      if (!r.ok) { if (r.status === 404 || r.status === 403) fails.add(href); return { ok: false, error: 'HTTP ' + r.status }; }
      const ct = String(r.headers.get('content-type') || 'image/png').split(';')[0].trim();
      if (!/^image\//.test(ct)) return { ok: false, error: 'not an image' };
      const buf = new Uint8Array(await r.arrayBuffer());
      if (buf.length > 500000) return { ok: false, error: 'too large' };
      let bin = '';
      for (let i = 0; i < buf.length; i += 8192) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 8192));
      const data = 'data:' + ct + ';base64,' + btoa(bin);
      if (cache.size > 400) cache.clear();
      cache.set(href, data);
      xbIdbSet(dbKey, data);
      return { ok: true, data };
    } catch (err) { return { ok: false, error: String(err && err.message || err) }; }
  };
  const p = xbRemoteImgChain.then(run, run);
  xbRemoteImgChain = p.then(() => {}, () => {});
  return p;
}

 
const XB_ACCT_KEY = 'xbAcctVault';
const XB_ACCT_PENDING = 'xbAcctPending';
const _xbMemSess = {};
function _xbB64(buf) {
  const u = new Uint8Array(buf); let b = '';
  for (let i = 0; i < u.length; i += 8192) b += String.fromCharCode.apply(null, u.subarray(i, i + 8192));
  return btoa(b);
}
function _xbUnb64(str) {
  const bin = atob(String(str || '')); const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}
async function _xbAcctKey(pin, salt, iters) {
  const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(pin)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: iters || 210000, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function _xbAcctEncrypt(pin, accounts, salt) {
  const saltU = salt || crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await _xbAcctKey(pin, saltU);
  const pt = new TextEncoder().encode(JSON.stringify({ accounts: Array.isArray(accounts) ? accounts : [] }));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, pt);
  return { v: 1, kdf: 'PBKDF2-SHA256', it: 210000, salt: _xbB64(saltU), iv: _xbB64(iv), data: _xbB64(ct), ts: Date.now() };
}
async function _xbAcctDecrypt(pin, vault) {
  if (!vault || !vault.data || !vault.salt || !vault.iv) return null;
  const key = await _xbAcctKey(pin, _xbUnb64(vault.salt), Number(vault.it) || 210000);
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: _xbUnb64(vault.iv) }, key, _xbUnb64(vault.data));
  const obj = JSON.parse(new TextDecoder().decode(pt));
  return Array.isArray(obj && obj.accounts) ? obj.accounts : null;
}
async function _xbLocalGet(key) { try { const o = await chrome.storage.local.get(key); return (o && o[key]) || null; } catch (e) { return null; } }
async function _xbLocalSet(key, val) { try { await chrome.storage.local.set({ [key]: val }); return true; } catch (e) { return false; } }
async function _xbLocalDel(key) { try { await chrome.storage.local.remove(key); return true; } catch (e) { return false; } }
async function _xbSessGet(key) {
  try { if (chrome.storage.session) { const o = await chrome.storage.session.get(key); if (o && o[key]) return o[key]; } } catch (e) {}
  return _xbMemSess[key] || null;
}
async function _xbSessSet(key, val) {
  _xbMemSess[key] = val;
  try { if (chrome.storage.session) await chrome.storage.session.set({ [key]: val }); } catch (e) {}
  return true;
}
async function _xbSessDel(key) {
  delete _xbMemSess[key];
  try { if (chrome.storage.session) await chrome.storage.session.remove(key); } catch (e) {}
  return true;
}
async function _xbAcctHandle(msg) {
  const op = String(msg.op || '');
  try {
    if (op === 'status') {
      const v = await _xbLocalGet(XB_ACCT_KEY);
      return { ok: true, has: !!(v && v.data) };
    }
    if (op === 'create') {
      const pin = String(msg.pin || '');
      if (pin.length < 4) return { ok: false, error: 'pin-short' };
      if (!Array.isArray(msg.accounts)) return { ok: false, error: 'bad-accounts' };
      const existing = await _xbLocalGet(XB_ACCT_KEY);
      if (existing && existing.data) return { ok: false, error: 'vault-exists' };
      await _xbLocalSet(XB_ACCT_KEY, await _xbAcctEncrypt(pin, msg.accounts, null));
      return { ok: true };
    }
    if (op === 'open') {
      const pin = String(msg.pin || '');
      const v = await _xbLocalGet(XB_ACCT_KEY);
      if (!v || !v.data) return { ok: false, error: 'no-vault' };
      try {
        const accounts = await _xbAcctDecrypt(pin, v);
        if (!accounts) return { ok: false, error: 'bad-pin' };
        return { ok: true, accounts };
      } catch (e) { return { ok: false, error: 'bad-pin' }; }
    }
    if (op === 'save') {
      const pin = String(msg.pin || '');
      if (pin.length < 4) return { ok: false, error: 'pin-short' };
      if (!Array.isArray(msg.accounts)) return { ok: false, error: 'bad-accounts' };
      const v = await _xbLocalGet(XB_ACCT_KEY);
      if (!v || !v.data) return { ok: false, error: 'no-vault' };
      try { const cur = await _xbAcctDecrypt(pin, v); if (!cur) return { ok: false, error: 'bad-pin' }; } catch (e) { return { ok: false, error: 'bad-pin' }; }
      await _xbLocalSet(XB_ACCT_KEY, await _xbAcctEncrypt(pin, msg.accounts, _xbUnb64(v.salt)));
      return { ok: true };
    }
    if (op === 'wipe') {
      const pin = String(msg.pin || '');
      const v = await _xbLocalGet(XB_ACCT_KEY);
      if (v && v.data && pin) {
        try { const cur = await _xbAcctDecrypt(pin, v); if (!cur) return { ok: false, error: 'bad-pin' }; } catch (e) { return { ok: false, error: 'bad-pin' }; }
      }
      await _xbLocalDel(XB_ACCT_KEY);
      await _xbSessDel(XB_ACCT_PENDING);
      return { ok: true };
    }
    if (op === 'pendingSet') {
      const p = msg.payload && typeof msg.payload === 'object' ? msg.payload : null;
      if (!p || !p.username || !p.password) return { ok: false, error: 'bad-payload' };
      await _xbSessSet(XB_ACCT_PENDING, {
        payload: {
          id: String(p.id || ''), label: String(p.label || ''), username: String(p.username), password: String(p.password),
          region: String(p.region || ''), profileId: String(p.profileId || ''), profileName: String(p.profileName || ''),
          users: Array.isArray(p.users) ? p.users.map(x => String(x || '')).filter(Boolean).slice(0, 60) : [],
        },
        ts: Date.now(),
      });
      return { ok: true };
    }
    if (op === 'pendingGet') {
      const o = await _xbSessGet(XB_ACCT_PENDING);
      if (!o || !o.payload || !o.ts || Date.now() - Number(o.ts) > 300000) { if (o) await _xbSessDel(XB_ACCT_PENDING); return { ok: true, payload: null }; }
      await _xbSessDel(XB_ACCT_PENDING);
      return { ok: true, payload: o.payload };
    }
    if (op === 'pendingClear') {
      await _xbSessDel(XB_ACCT_PENDING);
      return { ok: true };
    }
    return { ok: false, error: 'unsupported-op' };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
}

const XB_SPOOF_RULE_ID = 9001;
async function xbSpoofClean(cfg) {
  const out = { ok: true, cookies: 0, browsing: false, error: null };
  try {
    const domains = ['moviestarplanet2.com', 'moviestarplanet.com'];
    if (chrome.cookies && chrome.cookies.getAll) {
      const seen = new Set();
      for (const dom of domains) {
        let list = [];
        try { list = await chrome.cookies.getAll({ domain: dom }); } catch (e) {}
        for (const c of list || []) {
          const key = String(c.domain || '') + '|' + String(c.path || '/') + '|' + String(c.name || '');
          if (seen.has(key)) continue;
          seen.add(key);
          try {
            const host = String(c.domain || '').replace(/^\./, '');
            const url = (c.secure ? 'https://' : 'http://') + host + (c.path || '/');
            await chrome.cookies.remove({ url: url, name: c.name, storeId: c.storeId });
            out.cookies++;
          } catch (e) {}
        }
      }
    }
    if (chrome.browsingData && chrome.browsingData.remove) {
      const origins = ['https://moviestarplanet2.com', 'https://www.moviestarplanet2.com', 'https://moviestarplanet.com', 'https://www.moviestarplanet.com', 'https://m.moviestarplanet2.com'];
      await new Promise(res => {
        try {
          const maybe = chrome.browsingData.remove({ origins: origins }, { cookies: true, indexedDB: true, cache: true, cacheStorage: true, serviceWorkers: true, fileSystems: true, webSQL: true, localStorage: false }, () => res());
          if (maybe && typeof maybe.then === 'function') maybe.then(() => res(), () => res());
        } catch (e) { res(); }
      });
      out.browsing = true;
    }
  } catch (e) { out.error = String(e && e.message || e); }
  return out;
}

async function xbSpoofApply(cfg) {
  try {
    if (!chrome.declarativeNetRequest) return { ok: false, error: 'no-dnr' };
    cfg = cfg && typeof cfg === 'object' ? cfg : {};
    try { await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [XB_SPOOF_RULE_ID] }); } catch (e) {}
    if (!cfg.on) {
      try { await chrome.storage.local.remove('xbSpoofCfg'); } catch (e) {}
      return { ok: true, headers: false };
    }
    try { await chrome.storage.local.set({ xbSpoofCfg: cfg }); } catch (e) {}
    if (!cfg.opts || !cfg.opts.headers) return { ok: true, headers: false };
    const headers = [];
    const ua = String(cfg.ua || '').trim();
    if (ua) headers.push({ header: 'user-agent', operation: 'set', value: ua });
    if (cfg.acceptLanguages) headers.push({ header: 'accept-language', operation: 'set', value: String(cfg.acceptLanguages) });
    if (cfg.uaData && cfg.uaData.brands) {
      headers.push({ header: 'sec-ch-ua', operation: 'set', value: String(cfg.uaData.brands) });
      headers.push({ header: 'sec-ch-ua-mobile', operation: 'set', value: cfg.uaData.mobile ? '?1' : '?0' });
      headers.push({ header: 'sec-ch-ua-platform', operation: 'set', value: '"' + String(cfg.uaData.platform || '') + '"' });
      if (cfg.uaData.fullVersionList) headers.push({ header: 'sec-ch-ua-full-version-list', operation: 'set', value: String(cfg.uaData.fullVersionList) });
      if (cfg.uaData.arch) headers.push({ header: 'sec-ch-ua-arch', operation: 'set', value: '"' + String(cfg.uaData.arch) + '"' });
      if (cfg.uaData.bitness) headers.push({ header: 'sec-ch-ua-bitness', operation: 'set', value: '"' + String(cfg.uaData.bitness) + '"' });
      if (cfg.uaData.model) headers.push({ header: 'sec-ch-ua-model', operation: 'set', value: '"' + String(cfg.uaData.model) + '"' });
      if (cfg.uaData.platformVersion) headers.push({ header: 'sec-ch-ua-platform-version', operation: 'set', value: '"' + String(cfg.uaData.platformVersion) + '"' });
      if (cfg.uaData.wow64 !== undefined) headers.push({ header: 'sec-ch-ua-wow64', operation: 'set', value: cfg.uaData.wow64 ? '?1' : '?0' });
    }
    if (!headers.length) return { ok: true, headers: false };
    await chrome.declarativeNetRequest.updateDynamicRules({
      addRules: [{
        id: XB_SPOOF_RULE_ID,
        priority: 1,
        action: { type: 'modifyHeaders', requestHeaders: headers },
        condition: {
          requestDomains: ['moviestarplanet2.com', 'mspapis.com', 'mspcdns.com', 'moviestarplanet.app'],
          resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest', 'script', 'other', 'image', 'stylesheet', 'font', 'media'],
        },
      }],
    });
    return { ok: true, headers: true };
  } catch (err) { return { ok: false, error: String(err && err.message || err) }; }
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || typeof msg !== 'object') return false;

  if (msg.type === 'xb:spoof') {
    const cfg = msg.cfg && typeof msg.cfg === 'object' ? msg.cfg : {};
    if (cfg.clean) {
      xbSpoofClean(cfg).then(sendResponse, err => sendResponse({ ok: false, error: String(err && err.message || err) }));
    } else {
      xbSpoofApply(cfg).then(sendResponse, err => sendResponse({ ok: false, error: String(err && err.message || err) }));
    }
    return true;
  }

  if (msg.type === 'xb:acct') {
    _xbAcctHandle(msg).then(sendResponse, err => sendResponse({ ok: false, error: String(err && err.message || err) }));
    return true;
  }

  if (msg.type === 'xb:img') {
    (async () => {
      try {
        const u = new URL(String(msg.url || ''));
        if (u.protocol !== 'https:' || u.hostname !== 'cdn.starcity.gg') return { ok: false, error: 'host not allowed' };
        const base = (u.pathname.split('/').pop() || '');
        const key0 = base.endsWith('_256.png') ? decodeURIComponent(base.slice(0, -8)) : '';
        if (key0) {
          const packed = await xbPackImage(key0);
          if (packed) return { ok: true, data: packed, local: true };
        }
        return await xbFetchRemoteImage(u.href);
      } catch (err) { return { ok: false, error: String(err && err.message || err) }; }
    })().then(sendResponse);
    return true;
  }

  if (msg.type === 'xbAgSchedule') {
    try {
      const when = Number(msg.when);
      chrome.alarms.create('xbAgWake', {
        when: Number.isFinite(when) && when > Date.now() + 300 ? when : Date.now() + 800,
      });
      sendResponse({ ok: true });
    } catch (err) {
      sendResponse({ ok: false, error: String(err?.message || err) });
    }
    return false;
  }

  if (msg.type === 'xbAgClear') {
    try { chrome.alarms.clear('xbAgWake'); } catch {}
    sendResponse({ ok: true });
    return false;
  }

  if (msg.type === 'xb:home') {
    (async () => {
      try {
        const home = await _homeFullByName(msg.name);
        sendResponse(home?.bson_data
          ? { ok: true, home }
          : { ok: false, error: 'home-not-found' });
      } catch (err) {
        sendResponse({ ok: false, error: String(err?.message || err) });
      }
    })();
    return true;
  }

  if (msg.type === 'xb:pack') {
    (async () => {
      try {
        if (!_d3Cached()) await _warmD3Background();
        const emojis = _jsonCache.get('d3') || await _readJSON('d3');
        sendResponse(emojis && typeof emojis === 'object'
          ? { ok: true, emojis }
          : { ok: false, error: 'emojis-not-found' });
      } catch (err) {
        sendResponse({ ok: false, error: String(err?.message || err) });
      }
    })();
    return true;
  }

  if (msg.type === 'xb:prefetch') {
    (async () => {
      try {
        const packs = Array.isArray(msg.packs) ? msg.packs : ['d1', 'd2'];
        for (const p of packs) {
          const key = String(p || '').toLowerCase();
          if (key === 'd1' || key === 'homes') await _readJSON('d1');
          else if (key === 'd2' || key === 'questions') await _readJSON('d2');
          else if (key === 'd3' || key === 'emojis') await _warmD3Background();
          await _yieldUi(60);
        }
        sendResponse({ ok: true });
      } catch (err) {
        sendResponse({ ok: false, error: String(err?.message || err) });
      }
    })();
    return true;
  }

  if (msg.type === 'xb:catalog') {
    (async () => {
      try {
        const [homes, questions] = await Promise.all([_readJSON('d1'), _readJSON('d2')]);
        sendResponse({
          ok: true,
          homes: _homesLight(homes),
          questions: questions && typeof questions === 'object' ? questions : {},
        });
      } catch (err) {
        sendResponse({ ok: false, error: String(err?.message || err) });
      }
    })();
    return true;
  }

  if (msg.type === 'xb:input') {
    const tabId = sender?.tab?.id;
    if (typeof tabId !== 'number') {
      sendResponse({ ok: false, error: 'no-tab' });
      return false;
    }
    (async () => {
      try {
        const op = String(msg.op || '');
        if (op === 'attach') {
          await _dbgAttach(tabId);
          sendResponse({ ok: true, via: 'cdp' });
        } else if (op === 'detach') {
          await _dbgDetach(tabId);
          sendResponse({ ok: true, via: 'cdp' });
        } else if (op === 'click') {
          await _cdpClick(tabId, msg.x, msg.y);
          sendResponse({ ok: true, via: 'cdp' });
        } else if (op === 'type') {
          await _cdpType(tabId, msg.text);
          sendResponse({ ok: true, via: 'cdp' });
        } else if (op === 'clear') {
          await _cdpClear(tabId);
          sendResponse({ ok: true, via: 'cdp' });
        } else if (op === 'probe') {
          sendResponse(await _cdpProbe(tabId, msg.rect));
        } else {
          sendResponse({ ok: false, error: 'unsupported-op' });
        }
      } catch (err) {
        sendResponse({ ok: false, error: String(err?.message || err) });
      }
    })();
    return true;
  }

  if (msg.type === 'xb:injectMain') {
    (async () => {
      try { sendResponse(await injectHeavyCore(sender?.tab?.id, msg?.why)); }
      catch (err) { sendResponse({ ok: false, error: String(err?.message || err) }); }
    })();
    return true;
  }

  if (msg.type === 'xb-clipboard-write') {
    const text = String(msg.text || '');
    if (!text) { sendResponse({ ok: false }); return false; }
    (async () => {
      try {
        await navigator.clipboard.writeText(text);
        sendResponse({ ok: true });
      } catch {
        sendResponse({ ok: false });
      }
    })();
    return true;
  }

  if (msg.type === 'xb:boot') {
    sendResponse({ ok: true, homes: [], questions: {}, emojis: null, deferred: true });
    return false;
  }

  

  return false;
});

try {
  chrome.alarms.onAlarm.addListener(alarm => {
    if (!alarm || alarm.name !== 'xbAgWake') return;
    chrome.tabs.query({
      url: ['*://*.moviestarplanet2.com/*', '*://moviestarplanet2.com/*'],
    }, tabs => {
      for (const tab of tabs || []) {
        if (!tab?.id) continue;
        try { chrome.tabs.sendMessage(tab.id, { type: 'xbAgWake' }, () => void chrome.runtime.lastError); }
        catch {}
      }
    });
  });
} catch {}



const UPD_REPO = '6x0k/MSP2-LIQUID';
const UPD_BRANCH = 'main';
function _updNewer(a, b) {
  const pa = String(a || '').split('.').map(Number), pb = String(b || '').split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i] || 0, y = pb[i] || 0;
    if (y > x) return true;
    if (y < x) return false;
  }
  return false;
}
async function _checkUpdate() {
  try {
    const cur = chrome.runtime.getManifest().version;
    const res = await fetch(`https://raw.githubusercontent.com/${UPD_REPO}/${UPD_BRANCH}/manifest.json`, { cache: 'no-store' });
    if (!res.ok) return;
    const remote = await res.json();
    if (remote && remote.version && _updNewer(cur, remote.version)) {
      try { chrome.action.setBadgeText({ text: '!' }); chrome.action.setBadgeBackgroundColor({ color: '#e91e63' }); } catch {}
      try { chrome.storage.local.set({ xbUpdateAvailable: remote.version }); } catch {}
    } else {
      try { chrome.action.setBadgeText({ text: '' }); } catch {}
      try { chrome.storage.local.remove('xbUpdateAvailable'); } catch {}
    }
  } catch {}
}
try { chrome.runtime.onStartup.addListener(() => { _checkUpdate(); }); } catch {}
try { chrome.runtime.onInstalled.addListener(() => { _checkUpdate(); }); } catch {}
try {
  chrome.alarms.create('xbUpdCheck', { periodInMinutes: 360 });
  chrome.alarms.onAlarm.addListener(alarm => { if (alarm?.name === 'xbUpdCheck') _checkUpdate(); });
} catch {}
_checkUpdate();
