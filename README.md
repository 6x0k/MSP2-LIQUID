<p align="center">
  <img src="githubimage.png" alt="MSP2 LIQUID" width="920">
</p>

<h1 align="center">MSP2 LIQUID</h1>

<p align="center">
  <strong>Profile tools, pets, homes, quests, bots, signatures, fake shop items, online presence, live chat helpers and event collectors — everything in one browser extension for MovieStarPlanet 2.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Chrome-Extension-2b7de9?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Chrome Extension">
  <img src="https://img.shields.io/badge/Manifest%20V3-compatible-6f42c1?style=for-the-badge" alt="Manifest V3">
  <img src="https://img.shields.io/badge/Version-1.11.0-09b37e?style=for-the-badge" alt="Version">
  <img src="https://img.shields.io/badge/Game-MSP2-ff5f8f?style=for-the-badge" alt="MSP2">
</p>

<p align="center">
  <a href="#-features"><b>Features</b></a> •
  <a href="#-installation"><b>Installation</b></a> •
  <a href="#-usage"><b>Usage</b></a> •
  <a href="#-how-it-works"><b>How it works</b></a> •
  <a href="#disclaimer"><b>Disclaimer</b></a>
</p>

---

## ✨ Features

| Area | Highlights |
|---|---|
| 👤 **Profile** | Mood & status (permanent), pull/apply other players' moods, custom avatar & room images, look publishing with your own image, outfit copy, profile lookup, online/offline presence |
| 🐾 **Pets** | Own Pets section, built-in catalog of **253 pets** with images, search by name or template ID, swap your profile-popup pet and recolor it per slot |
| 🛒 **Fake Shop** | Toggle in the profile pane: the game shop shows diamond, VIP and package items for 1 soft — buys & inventory stay local only (not permanent) |
| 🏠 **Homes** | Apply bundled homes, harvest & save your own homes, home list management |
| 🎯 **Quests & Events** | Run daily/weekly/event quests, claim rewards & chests, collect event orbs (**up to 35/day**) with live counter and progress bar |
| 🤖 **Bots & Signatures** | Autographer for single/multiple targets, original greeting icons, event signatures, instant mode, send-to-all (room/selection/all friends for diamond styles), repeat mode, quiz bot & dress-up bot |
| 👥 **Friends & Messages** | Accept/reject requests, delete friends by level/VIP/all, auto-liker, read & clear DMs |
| 💬 **Live Chat & Room** | Live room player list, profile cards, copy IDs, apply moods from player cards, plaza follow, ghost join, position restore |
| 🛡️ **Spam Shield** | DM lockdown/burst mode, automatic spam blocking, AFK auto-reply with incoming DM list |
| 🧩 **Extras** | Emoji library with favorites, offers & VIP packages, automations (scheduler, loops, quest engine), command palette `Ctrl+K`, resizable panel, speed settings, 10 languages, token status |
| 📱 **iOS Dylib** | Same tool inside the official MSP2 app: floating 6x0k button (tap = show, tap again = hide), built-in web client with transparent bar, everything embedded in a single `XbTweak.dylib` |

<details>
<summary><b>📋 Full feature list</b> (click to expand)</summary>

<br>

**👤 Profile**
- Set mood and status text (applied permanently on the server)
- Pull and apply another player's mood
- Upload a custom avatar image and a custom room image
- Publish a look with your own image as the snapshot (checks the daily look limit first, 5/day)
- Copy outfits between profiles
- Profile lookup & inspect: profile ID, VIP, level/XP, mood, status, room, last login
- Online/offline status via the presence socket, friends list with search and clickable profiles (back button), green online dots
- Embedded profile and color-code views inside the profile pane (no popup windows)
- Embedded views take the full pane field (control deck and quick buttons return on close); the autograph panel is embedded the same way
- Change gender, restore appearance, restore room position

**🐾 Pets**
- Dedicated Pets section for your own profile
- Built-in catalog of 253 pets with images included (no external image hosts)
- Search pets by name or template ID, or enter a template ID manually
- Swap the pet shown in your profile popup and recolor it per color slot
- FirtsFluff is pinned as a quick shortcut

**🛒 Fake Shop**
- Toggle in the profile pane: the game shop shows diamond, VIP and package items for 1 soft (embedded catalog of 16,553 items)
- Purchases and inventory additions stay local to your browser — no soft/diamonds charged, looks using fake items are not saved by the server
- Turn OFF to restore the normal shop; fake items then disappear from the game inventory

**🏠 Homes**
- Apply bundled homes, harvest and save your own homes, manage your saved home list

**🎯 Quests & Events**
- Run quests (daily, weekly and event quests) and claim rewards and chests
- Collect event orbs — up to 35 per day — including Xmas plaza pickups and machine shakes, Halloween ghosts and other event pickups
- Live status, counter and progress in the Collect Event card

**🤖 Bots & Signatures**
- Autographer: send signatures to a single target or multiple targets (search by nick or ID)
- Styles: Normal (free), Star (1 diamond), Love (5 diamonds), Rainbow (15 diamonds), Party (25 diamonds), Super Star (50 diamonds)
- Event signatures (Halloween / Christmas) cost 1 diamond and are only active while the server offers them during the event
- Instant mode, send-to-all mode, cooldown- and VIP-aware waiting between sends
- Original greeting icons embedded (no emojis), repeat mode with custom interval (default 2m05s) for standard autographs
- Send to all friends at once for diamond styles (confirmation shows the total diamond cost first)
- Quiz bot (auto-answers questions) and Dress-Up bot

**👥 Friends & Messages**
- Accept or reject friend requests, delete friends by level, by VIP, or all friends
- Auto-liker for received requests, read incoming DMs and clear unread messages

**💬 Live Chat & Room**
- Live room player list with profile cards
- Copy profile IDs and apply a player's mood directly from their card
- Plaza follow (walk to / join a target player), ghost join (enter rooms invisibly), room position restore

**🛡️ Spam Shield**
- DM lockdown / burst mode against message spam
- Automatic spam blocking with instant block
- AFK auto-reply with incoming DM list

**🧩 Extras**
- Emoji library with search, favorites and quick actions
- Offers & VIP packages overview
- Automations: scheduler, loops and quest engine
- Command palette (`Ctrl+K`) to run actions quickly
- Per-task speed settings (very slow to very fast action delays)
- Custom accent color picker (replaces the preset theme circles) and 10 interface languages
- Session/token status indicator (logged in, expiring, expired)
- Custom panel backgrounds (image upload or URL, compressed & stored locally) and an update badge when a newer version is available

**📱 iOS Dylib**
- Floating 6x0k button over the official MSP2 app — tap once to show the tool, tap again to hide it (button switches to ✕ while open); draggable, position is remembered
- If the app itself provides an MSP2 web view, the tool is injected directly into it — otherwise the built-in web client opens (desktop user agent, transparent glass bar)
- Fully self-contained: `app.js`, `boot.js` and all data packs are embedded into the single `XbTweak.dylib`, so sideloading needs **only that one file**
- Long-press the button for the crash-proof diagnostic log (copy to clipboard)
- Works jailbroken (rootful/rootless `.deb`) and sideloaded (Sideloadly / ESign / TrollStore) — details in [`dylib/README.md`]([dylib]https://github.com/6x0k/MSP2-Liquid-dylib/README.md)

</details>

---

## 🚀 Installation

### Browser extension

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Open MovieStarPlanet 2 in the browser, log in, and click the extension icon to open the tool.

> The extension folder must contain `manifest.json`, `app.js`, `bg.js`, `boot.js`, `stub.js` and `d1.json`–`d3.json`. If the folder also contains `ios/` or `ios-tweak/`, that's fine — Chrome only loads the extension files.

### iOS dylib

See [📱 iOS Dylib](#-ios-dylib) below — or the full guide in [`ios-tweak/README.md`]([MSP2-Liquid-dylib/README.md](https://github.com/6x0k/MSP2-Liquid-dylib/README.md)).

---

## 🎮 Usage

| Goal | How |
|---|---|
| 🐾 **Change your profile pet** | Open the Pets section → pick a pet (or enter a template ID) → set the colors per slot → *Save pet in profile*. Own profile only: save your profile popup in-game once before first use so a pet element exists. |
| 📸 **Publish a look with your image** | Choose an image and publish your latest look with that image as its snapshot. The remaining daily limit is checked before publishing. |
| 🎯 **Collect event orbs** | Open the Collect Event card → *Collect all event orbs*. Claims the currently active event pickups (up to 35/day). |
| ✍️ **Send signatures** | Pick a signature style → search & select target player(s) → start. Event styles (Halloween / Christmas, 1 diamond) enable automatically while their event is running and disable again afterwards. Repeat mode resends the standard autograph on a custom interval (default 2m05s); diamond styles can be sent to all friends at once (confirmation shows the total diamond cost). |
| 🛒 **Try shop items for a look** | Profile pane → Fake Shop ON → open the game shop/wardrobe and buy items for 1 soft. Turn Fake Shop OFF afterwards; fake items are local only and looks using them are not saved by the server. |
| 📱 **Open/close on iOS** | Tap the floating 6x0k circle once to show the tool, tap again to hide it. Drag it anywhere; long-press it for diagnostics. |
| 🔑 **Session** | The tool uses the session of the logged-in game tab. The status indicator shows whether the session is valid, expiring or expired. |

---

## 📱 iOS Dylib

The same tool for the **official MSP2 iOS app** (`com.moviestarplanet22.msp2` / `com.moviestarplanet.msp2`) — no separate app needed:

- **Build:** GitHub Actions (`.github/workflows/build-tweak.yml`) produces `XbTweak.dylib` + `.deb` (rootful & rootless, arm64). All scripts and data are embedded into the dylib at build time.
- **Sideload (no jailbreak):** inject **only** `XbTweak.dylib` into a decrypted MSP2 IPA (Sideloadly, ESign, TrollStore/TrollFools). No extra files needed.
- **Jailbreak:** install the `.deb` (Dopamine/palera1n rootless or rootful).
- **In the app:** the tool injects into the game's own MSP2 web view when there is one; otherwise the floating button opens the built-in web client. Auto-open, button visibility and home URL are configurable — see [`ios-tweak/README.md`](ios-tweak/README.md) for preferences, install steps and troubleshooting (including the long-press diagnostic log).

---

## ⚙️ How it works

- MSP2 LIQUID runs inside the game page in your own browser and works with your own logged-in session.
- It calls the same web endpoints the game client uses (REST and GraphQL). Profile-content uploads are sent as signed BSON payloads, the same way the official client sends them.
- The pet catalog is embedded in the extension, so no external image hosts are needed.
- The diamond/VIP shop catalog is embedded as well; fake purchases never reach the official inventory.
- Greeting icons and pet images are embedded too — the tool needs no external image hosts.
- On iOS, a small native bridge (`ios-tweak/XbTweakBridge.m`) mirrors the extension's background handlers (`xb:boot`, `xb:pack`, `xb:catalog`, `xb:home`, clipboard, alarms, …) and injects the same `seed.js → stub.js → boot.js → app.js` into the web view — one codebase, two hosts.
- The only external request besides the game itself is an update check: `bg.js` fetches the public `manifest.json` from GitHub (no account or session data is sent) and shows a badge if a newer version exists.
- Every action runs under your account. The speed settings control the delay between actions — slower settings are gentler on the limits and cooldowns of the game.

---

## 🔒 Privacy

This is a **cleaned, privacy-focused build**. The parts of the original code that were unrelated to the tool's actual features were removed — in particular:

- ❌ password interception, password storage/queues and credential-vault uploads
- ❌ hardware/device fingerprinting (PC IDs, CPU/RAM/GPU, screen, browser & system metadata)
- ❌ heartbeat/presence reporting and external IP lookups
- ❌ third-party telemetry, account/token synchronization to external servers
- ❌ remote configuration, remote kill-switches and forced remote gating

What remains is the tool itself, talking to MSP2's own infrastructure. The session token is handled **locally** in your browser (the tool needs the active game session) and is not sent to any third-party service.

Permissions (`manifest.json`): `storage`, `scripting`, `debugger` (CDP interaction with the game page — only install from a source you trust), `clipboardWrite`, `alarms`; host access is limited to MSP2 domains plus `raw.githubusercontent.com` for the version check. No `webRequest` permission.

Want to audit it? Start with `manifest.json`, `bg.js`, `boot.js` and `stub.js`, then search for `fetch(`, `XMLHttpRequest`, `Authorization` or `accessToken`.

---

## Repository structure

```text
.
├── app.js            # Panel UI + tool logic (Liquid design)
├── bg.js             # Background service worker (messaging, data packs, update check)
├── boot.js           # Page ↔ extension bridge / in-game boot
├── stub.js           # Local session-token bridge
├── d1.json           # Bundled homes data
├── d2.json           # Bundled questions data
├── d3.json           # Bundled emoji data
├── manifest.json     # Extension manifest (permissions, icons, hosts)
├── githubimage.png   # Banner image (see top)
├── ios/              # Standalone jailbreak app (.deb) — see ios/README.txt
└── ios-tweak/        # iOS dylib tweak for the official app — see ios-tweak/README.md
```

For JavaScript syntax checks (no build step needed for the unpacked extension):

```bash
node --check app.js && node --check bg.js && node --check boot.js && node --check stub.js
```

---

## Disclaimer

This project is provided for educational and personal use.

MovieStarPlanet, MSP2 and related trademarks belong to their respective owners. This project is not affiliated with or endorsed by them.

Use browser automation and game-related functionality responsibly and at your own risk. Game rules, APIs and client behavior may change without notice.

<br>

<p align="center"><i>MSP2 LIQUID by 6x0k Space — one tool for everything around your MSP2 account.</i></p>
