(function () {
  "use strict";
  try {
    if (window !== window.top) return;
    if (!/(^|\.)moviestarplanet2\.com$/i.test(String(location.hostname || ""))) return;
    if (window.__xbSpoofScript) return;
    window.__xbSpoofScript = true;

    var PRESETS = {
      win11: {
        label: "Windows 11 · Chrome 131",
        ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        platform: "Win32", vendor: "Google Inc.", uaMobile: false, uaPlatform: "Windows", uaPlatformVersion: "15.0.0", uaArch: "x86", uaBitness: "64", uaModel: "",
        fullVersion: "131.0.6778.86",
        screens: [[1920, 1080, 1920, 1032, 24, 1], [2560, 1440, 2560, 1392, 24, 1], [1366, 768, 1366, 728, 24, 1], [1920, 1080, 1920, 1032, 24, 1.25]],
        hc: [8, 12, 16], dm: [8], touch: 0, tz: "Europe/Berlin", langs: [["de-DE", "de", "en-US", "en"], ["de-DE", "de"], ["de-DE", "de", "en"]],
        gl: [["Google Inc. (NVIDIA)", "ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Direct3D11 vs_5_0 ps_5_0, D3D11)"], ["Google Inc. (Intel)", "ANGLE (Intel, Intel(R) UHD Graphics 770 Direct3D11 vs_5_0 ps_5_0, D3D11)"], ["Google Inc. (AMD)", "ANGLE (AMD, AMD Radeon RX 6700 XT Direct3D11 vs_5_0 ps_5_0, D3D11)"]],
        plugins: "pdf", mobile: false, orientation: "landscape-primary"
      },
      mac15: {
        label: "macOS 15 · Chrome 131",
        ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        platform: "MacIntel", vendor: "Google Inc.", uaMobile: false, uaPlatform: "macOS", uaPlatformVersion: "15.1.0", uaArch: "x86", uaBitness: "64", uaModel: "",
        fullVersion: "131.0.6778.86",
        screens: [[1728, 1117, 1728, 1088, 30, 2], [1512, 982, 1512, 953, 30, 2], [2560, 1440, 2560, 1415, 30, 1]],
        hc: [8, 10, 12], dm: [8], touch: 0, tz: "Europe/Berlin", langs: [["de-DE", "de", "en-US", "en"], ["de-DE", "de"]],
        gl: [["Google Inc. (Apple)", "ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Pro, Unspecified Version)"], ["Google Inc. (Apple)", "ANGLE (Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version)"]],
        plugins: "pdf", mobile: false, orientation: "landscape-primary"
      },
      linux: {
        label: "Linux · Chrome 131",
        ua: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        platform: "Linux x86_64", vendor: "Google Inc.", uaMobile: false, uaPlatform: "Linux", uaPlatformVersion: "6.8.0", uaArch: "x86", uaBitness: "64", uaModel: "",
        fullVersion: "131.0.6778.86",
        screens: [[1920, 1080, 1920, 1053, 24, 1], [2560, 1440, 2560, 1413, 24, 1]],
        hc: [8, 12, 16], dm: [8], touch: 0, tz: "Europe/Berlin", langs: [["de-DE", "de", "en-US", "en"], ["de-DE", "de"]],
        gl: [["Google Inc. (Intel)", "ANGLE (Intel, Mesa Intel(R) UHD Graphics 620 (KBL GT2), OpenGL 4.6)"], ["Google Inc. (AMD)", "ANGLE (AMD, AMD Radeon RX 580 (POLARIS10), OpenGL 4.6)"]],
        plugins: "pdf", mobile: false, orientation: "landscape-primary"
      },
      android: {
        label: "Android 15 · Chrome Mobile",
        ua: "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
        platform: "Linux armv8l", vendor: "Google Inc.", uaMobile: true, uaPlatform: "Android", uaPlatformVersion: "15.0.0", uaArch: "", uaBitness: "", uaModel: "Pixel 9",
        fullVersion: "131.0.6778.86",
        screens: [[412, 915, 412, 915, 24, 2.625], [393, 873, 393, 873, 24, 2.75], [360, 800, 360, 800, 24, 3]],
        hc: [8], dm: [8], touch: 5, tz: "Europe/Berlin", langs: [["de-DE", "de", "en-US", "en"], ["de-DE", "de"]],
        gl: [["Google Inc. (ARM)", "ANGLE (ARM, Mali-G715, OpenGL ES 3.2)"], ["Qualcomm", "Adreno (TM) 750"]],
        plugins: "none", mobile: true, orientation: "portrait-primary"
      },
      iphone: {
        label: "iPhone · Safari Mobile",
        ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
        platform: "iPhone", vendor: "Apple Computer, Inc.", uaMobile: true, uaPlatform: null, uaPlatformVersion: "", uaArch: "", uaBitness: "", uaModel: "",
        fullVersion: "18.1",
        screens: [[393, 852, 393, 852, 24, 3], [430, 932, 430, 932, 24, 3]],
        hc: [6], dm: [], touch: 5, tz: "Europe/Berlin", langs: [["de-DE", "de", "en-US", "en"], ["de-DE", "de"]],
        gl: [["Apple Inc.", "Apple GPU"]],
        plugins: "none", mobile: true, orientation: "portrait-primary", noUAData: true, noChrome: true
      }
    };

    function seedNum(seed) {
      var h = 2166136261;
      var str = String(seed == null ? 0 : seed);
      for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
      return (h >>> 0) || 1;
    }
    function mulberry(a) {
      return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function pick(rng, arr) { if (!arr || !arr.length) return undefined; return arr[Math.floor(rng() * arr.length) % arr.length]; }

    function buildProfile(cfg) {
      cfg = cfg || {};
      var P = PRESETS[cfg.preset] || PRESETS.win11;
      var rng = mulberry(seedNum(cfg.seed));
      var variants = (cfg.opts && cfg.opts.variants !== false);
      var sc = variants ? pick(rng, P.screens) : P.screens[0];
      var hc = variants ? pick(rng, P.hc) : P.hc[0];
      var dm = variants && P.dm && P.dm.length ? pick(rng, P.dm) : (P.dm && P.dm.length ? P.dm[0] : undefined);
      var gl = variants ? pick(rng, P.gl) : P.gl[0];
      var langs = variants ? pick(rng, P.langs) : P.langs[0];
      var ua = P.ua;
      var brands = null, fullBrands = null;
      if (P.uaPlatform) {
        var major = P.fullVersion.split(".")[0];
        if (cfg.preset === "android") brands = [["Google Chrome", major], ["Chromium", major], ["Not_A Brand", "24"]];
        else if (cfg.preset === "mac15") brands = [["Google Chrome", major], ["Chromium", major], ["Not_A Brand", "24"]];
        else brands = [["Google Chrome", major], ["Chromium", major], ["Not_A Brand", "24"]];
        fullBrands = brands.map(function (b) { return { brand: b[0], version: b[0] === "Not_A Brand" ? "24.0.0.0" : P.fullVersion }; });
      }
      return {
        preset: cfg.preset || "win11", label: P.label, ua: ua, appVersion: ua.replace(/^Mozilla\//, ""),
        platform: P.platform, vendor: P.vendor, oscpu: undefined,
        uaMobile: !!P.uaMobile, uaPlatform: P.uaPlatform, uaPlatformVersion: P.uaPlatformVersion, uaArch: P.uaArch, uaBitness: P.uaBitness, uaModel: P.uaModel,
        uaFullVersion: P.fullVersion, brands: brands, fullBrands: fullBrands, noUAData: !!P.noUAData, noChrome: !!P.noChrome,
        screen: { w: sc[0], h: sc[1], aw: sc[2], ah: sc[3], cd: sc[4], dpr: sc[5] },
        hc: hc, dm: dm, touch: P.touch, languages: langs.slice(), language: langs[0], tz: P.tz,
        glVendor: gl[0], glRenderer: gl[1], plugins: P.plugins, mobile: !!P.mobile, orientation: P.orientation, pdf: !P.mobile
      };
    }
    try { window.__xbSpoofBuildProfile = buildProfile; window.__xbSpoofPresetList = Object.keys(PRESETS).map(function (k) { return { id: k, label: PRESETS[k].label }; }); } catch (e) {}

    var raw = null;
    try { raw = localStorage.getItem("_xb_spoof_v1"); } catch (e) {}
    if (!raw) return;
    var cfg = null;
    try { cfg = JSON.parse(raw); } catch (e) {}
    if (!cfg || !cfg.on) return;
    var p = buildProfile(cfg);
    var opts = Object.assign({ webgl: true, canvas: true, timezone: true, lang: true, screen: true, hardware: true, plugins: true, headers: true, touch: true, uadata: true, battery: true, media: true, audio: true, fonts: true, storage: true, cssmedia: true, memory: true }, cfg.opts || {});
    try { window.__xbSpoofActive = { preset: p.preset, label: p.label, at: Date.now() }; } catch (e) {}

    function def(obj, prop, getter) {
      try { Object.defineProperty(obj, prop, { get: getter, configurable: true, enumerable: true }); return true; } catch (e) { return false; }
    }
    function defVal(obj, prop, value) { return def(obj, prop, function () { return value; }); }

    function makeList(items) {
      var o = { length: items.length };
      items.forEach(function (it, i) { o[i] = it; });
      o.item = function (i) { return items[i] || null; };
      o.namedItem = function (n) { for (var i = 0; i < items.length; i++) { if (items[i] && items[i].name === n) return items[i]; } return null; };
      try { if (typeof Symbol !== "undefined" && Symbol.iterator) { o[Symbol.iterator] = function () { var i = 0; return { next: function () { return i < items.length ? { value: items[i++], done: false } : { value: undefined, done: true }; } }; }; } } catch (e) {}
      return o;
    }
    function makePlugins(count) {
      var names = ["PDF Viewer", "Chrome PDF Viewer", "Chromium PDF Viewer", "Microsoft Edge PDF Viewer", "WebKit built-in PDF"];
      var arr = [];
      for (var i = 0; i < Math.min(count, names.length); i++) {
        arr.push({ name: names[i], filename: "internal-pdf-viewer", description: "Portable Document Format", length: 1, item: function () { return null; }, namedItem: function () { return null; }, 0: { type: "application/pdf" } });
      }
      if (!arr.length) arr.push({ name: "PDF Viewer", filename: "internal-pdf-viewer", description: "Portable Document Format", length: 0, item: function () { return null; }, namedItem: function () { return null; } });
      var list = makeList(arr);
      list.refresh = function () {};
      return list;
    }
    function makeMimes() {
      var a = { type: "application/pdf", suffixes: "pdf", description: "Portable Document Format", enabledPlugin: null };
      var b = { type: "text/pdf", suffixes: "pdf", description: "Portable Document Format", enabledPlugin: null };
      var list = makeList([a, b]); list.refresh = function () {}; return list;
    }

    try {
      var nav = navigator;
      defVal(nav, "userAgent", p.ua);
      defVal(nav, "appVersion", p.appVersion);
      defVal(nav, "appName", "Netscape");
      defVal(nav, "appCodeName", "Mozilla");
      defVal(nav, "product", "Gecko");
      defVal(nav, "productSub", "20030107");
      defVal(nav, "vendor", p.vendor);
      defVal(nav, "vendorSub", "");
      defVal(nav, "platform", p.platform);
      defVal(nav, "webdriver", false);
      defVal(nav, "cookieEnabled", true);
      defVal(nav, "pdfViewerEnabled", !!p.pdf);
      if (opts.lang) {
        defVal(nav, "language", p.language);
        var langs = Object.freeze(p.languages.slice());
        defVal(nav, "languages", langs);
      }
      if (opts.hardware) {
        defVal(nav, "hardwareConcurrency", p.hc);
        defVal(nav, "deviceMemory", p.dm);
        defVal(nav, "maxTouchPoints", p.touch);
      }
      if (opts.uadata) {
        if (p.noUAData || !p.brands) {
          try { Object.defineProperty(nav, "userAgentData", { get: function () { return undefined; }, configurable: true, enumerable: true }); } catch (e) {}
        } else {
          var brandsList = p.brands.map(function (b) { return Object.freeze({ brand: b[0], version: String(b[1]) }); });
          var high = {
            architecture: p.uaArch, bitness: p.uaBitness, brands: brandsList, fullVersionList: (p.fullBrands || []).map(function (b) { return { brand: b.brand, version: b.version }; }),
            mobile: !!p.uaMobile, model: p.uaModel || "", platform: p.uaPlatform, platformVersion: p.uaPlatformVersion, uaFullVersion: p.uaFullVersion, wow64: false
          };
          var uad = {
            brands: Object.freeze(brandsList.slice()), mobile: !!p.uaMobile, platform: p.uaPlatform || "",
            getHighEntropyValues: function (hints) {
              var out = { brands: brandsList, mobile: !!p.uaMobile, platform: p.uaPlatform || "" };
              var wanted = Array.isArray(hints) ? hints : [];
              for (var i = 0; i < wanted.length; i++) { if (wanted[i] in high) out[wanted[i]] = high[wanted[i]]; }
              return Promise.resolve(out);
            },
            toJSON: function () { return { brands: brandsList, mobile: !!p.uaMobile, platform: p.uaPlatform || "" }; }
          };
          try { Object.defineProperty(nav, "userAgentData", { get: function () { return uad; }, configurable: true, enumerable: true }); } catch (e) {}
        }
      }
      if (opts.plugins) {
        try { Object.defineProperty(nav, "plugins", { get: function () { return p.plugins === "pdf" ? makePlugins(5) : makePlugins(0); }, configurable: true, enumerable: true }); } catch (e) {}
        try { Object.defineProperty(nav, "mimeTypes", { get: function () { return p.plugins === "pdf" ? makeMimes() : makeList([]); }, configurable: true, enumerable: true }); } catch (e) {}
      }
      try {
        var conn = { effectiveType: p.mobile ? "4g" : "4g", rtt: 50, downlink: 10, saveData: false, type: p.mobile ? "cellular" : "wifi" };
        try { Object.defineProperty(nav, "connection", { get: function () { return conn; }, configurable: true, enumerable: true }); } catch (e) {}
      } catch (e) {}
      if (opts.battery) {
        try { nav.getBattery = function () { return Promise.resolve({ charging: true, chargingTime: 0, dischargingTime: Infinity, level: 1, onchargingchange: null, onchargingtimechange: null, ondischargingtimechange: null, onlevelchange: null, addEventListener: function () {}, removeEventListener: function () {} }); }; } catch (e) {}
      }
      if (p.noChrome) {
        try { if (typeof window.chrome === "object") { Object.defineProperty(window, "chrome", { get: function () { return undefined; }, configurable: true, enumerable: true }); } } catch (e) {}
      }
      if (p.noUAData) { try { defVal(nav, "userAgentData", undefined); } catch (e) {} }
    } catch (e) {}

    if (opts.screen) {
      try {
        var scr = screen;
        defVal(scr, "width", p.screen.w); defVal(scr, "height", p.screen.h);
        defVal(scr, "availWidth", p.screen.aw); defVal(scr, "availHeight", p.screen.ah);
        defVal(scr, "colorDepth", p.screen.cd); defVal(scr, "pixelDepth", p.screen.cd);
        var orient = { type: p.orientation, angle: 0, onchange: null, lock: function () { return Promise.resolve(); }, unlock: function () {}, addEventListener: function () {}, removeEventListener: function () {} };
        try { Object.defineProperty(scr, "orientation", { get: function () { return orient; }, configurable: true, enumerable: true }); } catch (e) {}
        defVal(window, "devicePixelRatio", p.screen.dpr);
        defVal(window, "outerWidth", p.screen.w); defVal(window, "outerHeight", p.screen.ah);
      } catch (e) {}
    }

    if (opts.timezone) {
      try {
        var OrigDTF = Intl.DateTimeFormat;
        var origRO = OrigDTF.prototype.resolvedOptions;
        OrigDTF.prototype.resolvedOptions = function () {
          var o = origRO.apply(this, arguments);
          try { Object.defineProperty(o, "timeZone", { value: p.tz, configurable: true, enumerable: true }); } catch (e) {}
          return o;
        };
        function offsetFor(date) {
          try {
            var dtf = new OrigDTF("en-US", { timeZone: p.tz, hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
            var parts = dtf.formatToParts(date), map = {};
            parts.forEach(function (pt) { map[pt.type] = pt.value; });
            var asUTC = Date.UTC(Number(map.year), Number(map.month) - 1, Number(map.day), Number(map.hour) % 24, Number(map.minute), Number(map.second));
            return Math.round((asUTC - date.getTime()) / 60000);
          } catch (e) { return null; }
        }
        Date.prototype.getTimezoneOffset = function () {
          var d = new Date(this.getTime());
          var off = offsetFor(d);
          return off == null ? 0 : -off;
        };
        var origDTF = OrigDTF;
        var WrappedDTF = function (locales, options) {
          var o = options ? Object.assign({}, options) : {};
          if (!o.timeZone) o.timeZone = p.tz;
          if (this instanceof WrappedDTF) return new origDTF(locales, o);
          return new origDTF(locales, o);
        };
        WrappedDTF.prototype = origDTF.prototype;
        WrappedDTF.supportedLocalesOf = origDTF.supportedLocalesOf.bind(origDTF);
        try { Intl.DateTimeFormat = WrappedDTF; } catch (e) {}
      } catch (e) {}
    }

    if (opts.webgl) {
      try {
        function patchGL(proto) {
          if (!proto || proto.__xbSpoofPatched) return;
          proto.__xbSpoofPatched = true;
          var origGetParameter = proto.getParameter;
          if (origGetParameter) {
            proto.getParameter = function (pname) {
              try {
                if (pname === 37445) return p.glVendor;
                if (pname === 37446) return p.glRenderer;
                if (pname === 7936) return p.glVendor;
                if (pname === 7937) return p.glRenderer;
              } catch (e) {}
              return origGetParameter.apply(this, arguments);
            };
          }
          var origGetExt = proto.getExtension;
          if (origGetExt) {
            proto.getExtension = function (name) {
              var r = origGetExt.apply(this, arguments);
              if (!r && String(name).toLowerCase() === "webgl_debug_renderer_info") {
                return { UNMASKED_VENDOR_WEBGL: 37445, UNMASKED_RENDERER_WEBGL: 37446 };
              }
              return r;
            };
          }
          var origSupp = proto.getSupportedExtensions;
          if (origSupp) {
            proto.getSupportedExtensions = function () {
              var r = origSupp.apply(this, arguments);
              try { if (Array.isArray(r) && r.indexOf("WEBGL_debug_renderer_info") < 0) r = r.concat(["WEBGL_debug_renderer_info"]); } catch (e) {}
              return r;
            };
          }
        }
        patchGL(window.WebGLRenderingContext && WebGLRenderingContext.prototype);
        patchGL(window.WebGL2RenderingContext && WebGL2RenderingContext.prototype);
      } catch (e) {}
    }

    if (opts.canvas) {
      try {
        var seedC = seedNum(cfg.seed) >>> 0;
        var origGID = CanvasRenderingContext2D.prototype.getImageData;
        if (origGID) {
          CanvasRenderingContext2D.prototype.getImageData = function (sx, sy, sw, sh) {
            var img = origGID.apply(this, arguments);
            try {
              if (img && img.data && img.width > 0 && img.height > 0 && sw <= 512 && sh <= 512) {
                var d = img.data;
                for (var y = 0; y < img.height; y += 3) {
                  for (var x = 0; x < img.width; x += 3) {
                    var idx = (y * img.width + x) * 4;
                    if (d[idx + 3] === 0) continue;
                    var h = (Math.imul(x + 1, 73856093) ^ Math.imul(y + 1, 19349663) ^ Math.imul(seedC, 83492791)) >>> 0;
                    var delta = (h & 1) ? 1 : -1;
                    d[idx] = Math.max(0, Math.min(255, d[idx] + delta));
                  }
                }
              }
            } catch (e) {}
            return img;
          };
        }
      } catch (e) {}
    }

    if (opts.cssmedia || (p.mobile && opts.touch)) {
      try {
        var origMM = window.matchMedia;
        if (origMM) {
          var schemeDark = false;
          if (opts.cssmedia) { try { schemeDark = (seedNum((cfg && cfg.seed) || 0) % 5) === 0; } catch (e) {} }
          var fakeMM = function (q) {
            var qs = String(q || "").toLowerCase().replace(/\s+/g, " ");
            var mql = origMM.call(window, q);
            var override = null;
            if (opts.cssmedia) {
              if (/prefers-color-scheme\s*:\s*dark/.test(qs)) override = schemeDark;
              else if (/prefers-color-scheme\s*:\s*light/.test(qs)) override = !schemeDark;
              else if (/prefers-reduced-motion\s*:\s*reduce/.test(qs)) override = false;
              else if (/prefers-reduced-motion\s*:\s*no-preference/.test(qs)) override = true;
              else if (/color-gamut\s*:\s*srgb/.test(qs)) override = true;
              else if (/color-gamut\s*:\s*(p3|rec2020)/.test(qs)) override = false;
              else if (/dynamic-range\s*:\s*standard/.test(qs)) override = true;
              else if (/dynamic-range\s*:\s*high/.test(qs)) override = false;
              else if (/forced-colors\s*:\s*none/.test(qs)) override = true;
              else if (/forced-colors\s*:\s*active/.test(qs)) override = false;
              else if (/inverted-colors\s*:\s*none/.test(qs)) override = true;
              else if (/inverted-colors\s*:\s*inverted/.test(qs)) override = false;
            }
            if (override == null && p.mobile && opts.touch) {
              if (/pointer\s*:\s*coarse/.test(qs)) override = true;
              else if (/pointer\s*:\s*fine/.test(qs)) override = false;
              else if (/any-pointer\s*:\s*coarse/.test(qs)) override = true;
              else if (/any-pointer\s*:\s*fine/.test(qs)) override = false;
              else if (/hover\s*:\s*none/.test(qs)) override = true;
              else if (/hover\s*:\s*hover/.test(qs)) override = false;
            }
            if (override != null) {
              try {
                Object.defineProperty(mql, "matches", { get: function () { return override; }, configurable: true });
                Object.defineProperty(mql, "media", { get: function () { return q; }, configurable: true });
              } catch (e) {}
            }
            return mql;
          };
          try { window.matchMedia = fakeMM; } catch (e) {}
        }
      } catch (e) {}
    }

    if (p.mobile && opts.touch) {
      try {
        var fakeTouches = function () { return []; };
        if (!("ontouchstart" in window)) {
          try { Object.defineProperty(window, "ontouchstart", { get: function () { return null; }, configurable: true, enumerable: true }); } catch (e) {}
        }
        try { defVal(navigator, "maxTouchPoints", p.touch || 5); } catch (e) {}
      } catch (e) {}
    }
    if (opts.fonts) {
      try {
        var origMeasure = CanvasRenderingContext2D.prototype.measureText;
        if (origMeasure) {
          var seedF = seedNum(cfg.seed + "|font") >>> 0;
          CanvasRenderingContext2D.prototype.measureText = function (text) {
            var m = origMeasure.apply(this, arguments);
            try {
              var str = String(text == null ? "" : text);
              var h = seedF;
              for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0; }
              var delta = ((h % 23) - 11) / 100;
              var w = Number(m.width);
              if (!isFinite(w)) return m;
              if (typeof Proxy !== "undefined") {
                return new Proxy(m, { get: function (t, k) { if (k === "width") return w + delta; var v = t[k]; return typeof v === "function" ? v.bind(t) : v; } });
              }
              try { Object.defineProperty(m, "width", { get: function () { return w + delta; }, configurable: true }); } catch (e) {}
            } catch (e) {}
            return m;
          };
        }
      } catch (e) {}
    }

    if (opts.audio) {
      try {
        var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        if (OAC && OAC.prototype && OAC.prototype.startRendering) {
          var origStart = OAC.prototype.startRendering;
          var seedA = seedNum(cfg.seed + "|audio") >>> 0;
          OAC.prototype.startRendering = function () {
            return origStart.apply(this, arguments).then(function (buf) {
              try {
                if (!buf || typeof buf.getChannelData !== "function") return buf;
                var chs = Math.min(buf.numberOfChannels || 1, 2);
                for (var c = 0; c < chs; c++) {
                  var d = buf.getChannelData(c);
                  var lim = Math.min(d.length, 64);
                  for (var i = 0; i < lim; i++) {
                    var h = (Math.imul(i + 1, 2654435761) ^ seedA) >>> 0;
                    d[i] = d[i] + (((h % 2001) - 1000) / 100000000);
                  }
                }
              } catch (e) {}
              return buf;
            });
          };
        }
      } catch (e) {}
    }

    if (opts.media) {
      try {
        var md = navigator.mediaDevices;
        if (md && md.enumerateDevices) {
          var seedM = seedNum(cfg.seed + "|media") >>> 0;
          var mkDev = function (kind, label, idx) {
            var h = (Math.imul(idx + 7, 2654435761) ^ seedM) >>> 0;
            var id = ("dev" + idx + "_" + h.toString(16)).slice(0, 32);
            return { deviceId: id.padEnd(32, "0"), kind: kind, label: label, groupId: id.slice(0, 24).padEnd(24, "0") };
          };
          var fakeDevices = p.mobile
            ? [mkDev("audioinput", "Default - Microphone", 1), mkDev("audiooutput", "Default - Speaker", 2), mkDev("videoinput", "Back Camera", 3), mkDev("videoinput", "Front Camera", 4)]
            : [mkDev("audioinput", "Default - Microphone (Realtek(R) Audio)", 1), mkDev("audiooutput", "Default - Speakers (Realtek(R) Audio)", 2), mkDev("videoinput", "Integrated Camera", 3)];
          md.enumerateDevices = function () { return Promise.resolve(fakeDevices.map(function (d) { return Object.assign({}, d); })); };
        }
      } catch (e) {}
    }

    if (opts.storage) {
      try {
        if (navigator.storage && navigator.storage.estimate) {
          var seedS = seedNum(cfg.seed + "|storage") >>> 0;
          var quota = p.mobile ? (60 + (seedS % 40)) * 1000 * 1000 * 1000 : (280 + (seedS % 90)) * 1000 * 1000 * 1000;
          var usage = 120000 + (seedS % 900000);
          navigator.storage.estimate = function () { return Promise.resolve({ quota: quota, usage: usage, usageDetails: { indexedDB: usage, caches: 0, serviceWorkerRegistrations: 0, fileSystem: 0 } }); };
        }
      } catch (e) {}
    }

    if (opts.memory) {
      try {
        var seedH = seedNum(cfg.seed + "|mem") >>> 0;
        var memObj = { jsHeapSizeLimit: p.mobile ? 4294705152 : 2172649472, totalJSHeapSize: 28000000 + (seedH % 20000000), usedJSHeapSize: 18000000 + (seedH % 12000000) };
        try { Object.defineProperty(performance, "memory", { get: function () { return memObj; }, configurable: true, enumerable: true }); } catch (e) {}
      } catch (e) {}
    }

  } catch (e) {
    try { console.warn("[xb-spoof]", e); } catch (_e) {}
  }
})();
