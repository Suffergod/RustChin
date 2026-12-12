param(
    [string]$OutputDir = (Join-Path (Split-Path -Parent $PSScriptRoot) "releases"),
    [switch]$SkipFirefox
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$manifestPath = Join-Path $root "manifest.json"
$manifestRaw = [System.IO.File]::ReadAllText($manifestPath, [System.Text.Encoding]::UTF8)
$manifest = $manifestRaw | ConvertFrom-Json
$version = $manifest.version

if (-not (Test-Path $OutputDir)) {
    New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null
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

function New-StagedCopy([string]$stagingDir) {
    if (Test-Path $stagingDir) {
        Remove-Item $stagingDir -Recurse -Force
    }
    New-Item -ItemType Directory -Force -Path $stagingDir | Out-Null

    foreach ($item in $includeItems) {
        $src = Join-Path $root $item
        if (-not (Test-Path $src)) {
            throw "Missing required extension entry: $item"
        }
        Copy-Item -Path $src -Destination (Join-Path $stagingDir $item) -Recurse -Force
    }
}

function New-PosixZip([string]$sourceDir, [string]$zipPath) {
    Add-Type -AssemblyName System.IO.Compression
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    if (Test-Path $zipPath) {
        Remove-Item $zipPath -Force
    }
    $resolvedRoot = (Resolve-Path $sourceDir).Path.TrimEnd('\', '/')
    $zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
    try {
        $files = Get-ChildItem -Path $resolvedRoot -Recurse -File
        foreach ($file in $files) {
            $relPath = $file.FullName.Substring($resolvedRoot.Length + 1).Replace('\', '/')
            [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
                $zip,
                $file.FullName,
                $relPath,
                [System.IO.Compression.CompressionLevel]::Optimal
            ) | Out-Null
        }
    }
    finally {
        $zip.Dispose()
    }
}

# 1. Chrome Web Store MV3 package
$chromeZip = Join-Path $OutputDir "RustChin-v$version.zip"
$chromeStaging = Join-Path $env:TEMP "rustchin_pkg_chrome_$version"
New-StagedCopy $chromeStaging
New-PosixZip $chromeStaging $chromeZip
Remove-Item $chromeStaging -Recurse -Force

$chromeKB = [Math]::Round((Get-Item $chromeZip).Length / 1KB, 1)
Write-Output "Created Chrome Web Store package: $chromeZip ($chromeKB KB)"

# 2. Firefox Add-ons (AMO) MV3 package
if (-not $SkipFirefox) {
    $fxZip = Join-Path $OutputDir "RustChin-v$version-firefox.zip"
    $fxStaging = Join-Path $env:TEMP "rustchin_pkg_firefox_$version"
    New-StagedCopy $fxStaging

    $fxManifestObj = $manifestRaw | ConvertFrom-Json
    $fxManifestObj.background = [ordered]@{
        scripts = @("background.js")
    }
    $geckoSettings = [ordered]@{
        gecko = [ordered]@{
            id = "rustchin@rust-chin.ir"
            strict_min_version = "142.0"
            data_collection_permissions = [ordered]@{
                required = @("none")
            }
        }
    }
    $fxManifestObj | Add-Member -NotePropertyName "browser_specific_settings" -NotePropertyValue $geckoSettings -Force

    $fxJson = $fxManifestObj | ConvertTo-Json -Depth 12
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText((Join-Path $fxStaging "manifest.json"), $fxJson + "`n", $utf8NoBom)

    # Firefox AMO enforces <= 45/50 chars on manifest `name` while Chrome allows 75.
    $fxShortNames = @{
        "en" = "RustChin راست‌چین | Persian RTL & AI Fonts"
        "fa" = "راست‌چین (RustChin) | فونت فارسی هوش مصنوعی"
        "ar" = "RustChin | محاذاة عربية RTL وخطوط للذكاء"
    }
    foreach ($loc in $fxShortNames.Keys) {
        $msgPath = Join-Path $fxStaging "_locales\$loc\messages.json"
        if (Test-Path $msgPath) {
            $msgObj = [System.IO.File]::ReadAllText($msgPath, [System.Text.Encoding]::UTF8) | ConvertFrom-Json
            $msgObj.appName.message = $fxShortNames[$loc]
            $msgJson = $msgObj | ConvertTo-Json -Depth 6
            [System.IO.File]::WriteAllText($msgPath, $msgJson + "`n", $utf8NoBom)
        }
    }

    New-PosixZip $fxStaging $fxZip
    Remove-Item $fxStaging -Recurse -Force

    $fxKB = [Math]::Round((Get-Item $fxZip).Length / 1KB, 1)
    Write-Output "Created Firefox AMO MV3 package: $fxZip ($fxKB KB)"
}
