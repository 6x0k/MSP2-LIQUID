# MSP2 LIQUID - Auto-Updater
# Vergleicht die lokalen Extensions-Dateien mit GitHub (Version + SHA256)
# und laedt nur geaenderte Dateien herunter (mit Backup des alten Stands).
#
# Nutzung (im Extensions-Ordner, der die manifest.json enthaelt):
#   powershell -ExecutionPolicy Bypass -File .\update.ps1
#   Vorschau ohne Aenderungen:
#   powershell -ExecutionPolicy Bypass -File .\update.ps1 -DryRun

param(
  [string]$Folder = $PSScriptRoot,
  [string]$Repo = "6x0k/MSP2-LIQUID",
  [string]$Branch = "main",
  [switch]$DryRun
)

$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$files = @("manifest.json", "app.js", "bg.js", "boot.js", "spoof.js", "seed.js", "d1.json", "d2.json", "d3.json")
$base = "https://raw.githubusercontent.com/$Repo/$Branch"

# Ordner aufloesen: $Folder muss manifest.json enthalten, sonst Unterordner versuchen
if (-not (Test-Path (Join-Path $Folder "manifest.json"))) {
  $sub = Join-Path $PSScriptRoot "MSP2-Liquid-Extension"
  if (Test-Path (Join-Path $sub "manifest.json")) { $Folder = $sub }
  else { Write-Host "manifest.json nicht gefunden in: $Folder" -ForegroundColor Red; exit 1 }
}

Write-Host ""
Write-Host "=== MSP2 LIQUID Updater ===" -ForegroundColor Cyan
Write-Host "Ordner : $Folder"
Write-Host "Repo   : $Repo ($Branch)"

$localManifest = Get-Content (Join-Path $Folder "manifest.json") -Raw | ConvertFrom-Json
$localVersion = [string]$localManifest.version
Write-Host "Lokal  : v$localVersion"

try {
  $bust = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
  $remoteManifest = Invoke-RestMethod "$base/manifest.json?t=$bust" -Headers @{ "Cache-Control" = "no-cache" }
} catch {
  Write-Host "GitHub nicht erreichbar oder Repo/branch nicht gefunden: $base" -ForegroundColor Red
  Write-Host $_.Exception.Message
  exit 1
}
$remoteVersion = [string]$remoteManifest.version
Write-Host "GitHub : v$remoteVersion"

$tmp = Join-Path $env:TEMP ("msp2upd-" + [guid]::NewGuid().ToString("N").Substring(0, 8))
New-Item -ItemType Directory -Force $tmp | Out-Null

$changed = @()
$same = @()
try {
  foreach ($f in $files) {
    $remotePath = Join-Path $tmp $f
    try {
      Invoke-WebRequest "$base/$f" -OutFile $remotePath -UseBasicParsing
    } catch {
      Write-Host "  Download fehlgeschlagen: $f ($($_.Exception.Message))" -ForegroundColor Yellow
      continue
    }
    $localPath = Join-Path $Folder $f
    if (-not (Test-Path $localPath)) {
      $changed += [pscustomobject]@{ Name = $f; Local = 0; Remote = (Get-Item $remotePath).Length; Why = "fehlt lokal" }
      continue
    }
    $lh = (Get-FileHash $localPath -Algorithm SHA256).Hash
    $rh = (Get-FileHash $remotePath -Algorithm SHA256).Hash
    if ($lh -ne $rh) {
      $changed += [pscustomobject]@{ Name = $f; Local = (Get-Item $localPath).Length; Remote = (Get-Item $remotePath).Length; Why = "unterschiedlich" }
    } else {
      $same += $f
    }
  }
} finally {
  # Temp wird am Ende geloescht (nach optionalem Kopieren)
}

Write-Host ""
if ($same.Count -gt 0) { Write-Host ("Unveraendert: " + ($same -join ", ")) -ForegroundColor DarkGray }
if ($changed.Count -eq 0) {
  Write-Host "Alles aktuell - keine Aenderungen noetig. (v$localVersion == v$remoteVersion)" -ForegroundColor Green
  Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
  exit 0
}

Write-Host "Zu aktualisieren:" -ForegroundColor Yellow
foreach ($c in $changed) {
  Write-Host ("  {0,-14} lokal {1,10} B  ->  GitHub {2,10} B  ({3})" -f $c.Name, $c.Local, $c.Remote, $c.Why)
}

if ($DryRun) {
  Write-Host ""
  Write-Host "DryRun: es wurde nichts geschrieben." -ForegroundColor Cyan
  Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
  exit 0
}

# Backup der alten Dateien
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backupDir = Join-Path $Folder ("backup-" + $stamp)
New-Item -ItemType Directory -Force $backupDir | Out-Null
foreach ($c in $changed) {
  $lp = Join-Path $Folder $c.Name
  if (Test-Path $lp) { Copy-Item $lp $backupDir -Force }
}
Write-Host ""
Write-Host "Backup: $backupDir" -ForegroundColor DarkGray

foreach ($c in $changed) {
  Copy-Item (Join-Path $tmp $c.Name) (Join-Path $Folder $c.Name) -Force
  Write-Host "  aktualisiert: $($c.Name)" -ForegroundColor Green
}
Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "Update fertig: v$localVersion -> v$remoteVersion" -ForegroundColor Green
Write-Host "Bitte die Extension in chrome://extensions per Reload-Button neu laden."
