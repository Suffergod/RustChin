param(
    [string]$OutputDir = (Join-Path (Split-Path -Parent $PSScriptRoot) "releases")
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$manifest = Get-Content (Join-Path $root "manifest.json") -Raw | ConvertFrom-Json
$version = $manifest.version

if (-not (Test-Path $OutputDir)) {
    New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null
}

$zipPath = Join-Path $OutputDir "RustChin-v$version.zip"
if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}

$includeItems = @(
    "manifest.json",
    "background.js",
    "LICENSE",
    "PRIVACY.md",
    "_locales",
    "core",
    "sites",
    "fonts",
    "icons",
    "popup",
    "options"
)

$staging = Join-Path $env:TEMP "rustchin_pkg_$version"
if (Test-Path $staging) {
    Remove-Item $staging -Recurse -Force
}
New-Item -ItemType Directory -Force -Path $staging | Out-Null

foreach ($item in $includeItems) {
    $src = Join-Path $root $item
    if (-not (Test-Path $src)) {
        throw "Missing required extension entry: $item"
    }
    Copy-Item -Path $src -Destination (Join-Path $staging $item) -Recurse -Force
}

Compress-Archive -Path (Join-Path $staging "*") -DestinationPath $zipPath -CompressionLevel Optimal
Remove-Item $staging -Recurse -Force

$sizeKB = [Math]::Round((Get-Item $zipPath).Length / 1KB, 1)
Write-Output "Created clean Chrome Web Store package: $zipPath ($sizeKB KB)"
