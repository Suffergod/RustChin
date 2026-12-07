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

# 1. Chrome Web Store MV3 package
$chromeZip = Join-Path $OutputDir "RustChin-v$version.zip"
if (Test-Path $chromeZip) {
    Remove-Item $chromeZip -Force
}

$chromeStaging = Join-Path $env:TEMP "rustchin_pkg_chrome_$version"
New-StagedCopy $chromeStaging
Compress-Archive -Path (Join-Path $chromeStaging "*") -DestinationPath $chromeZip -CompressionLevel Optimal
Remove-Item $chromeStaging -Recurse -Force

$chromeKB = [Math]::Round((Get-Item $chromeZip).Length / 1KB, 1)
Write-Output "Created Chrome Web Store package: $chromeZip ($chromeKB KB)"

# 2. Firefox Add-ons (AMO) MV3 package
if (-not $SkipFirefox) {
    $fxZip = Join-Path $OutputDir "RustChin-v$version-firefox.zip"
    if (Test-Path $fxZip) {
        Remove-Item $fxZip -Force
    }

    $fxStaging = Join-Path $env:TEMP "rustchin_pkg_firefox_$version"
    New-StagedCopy $fxStaging

    $fxManifestObj = $manifestRaw | ConvertFrom-Json
    $fxManifestObj.background = [ordered]@{
        scripts = @("background.js")
    }
    $geckoSettings = [ordered]@{
        gecko = [ordered]@{
            id = "rustchin@rust-chin.ir"
            strict_min_version = "140.0"
            data_collection_permissions = [ordered]@{
                required = @("none")
            }
        }
    }
    $fxManifestObj | Add-Member -NotePropertyName "browser_specific_settings" -NotePropertyValue $geckoSettings -Force

    $fxJson = $fxManifestObj | ConvertTo-Json -Depth 12
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText((Join-Path $fxStaging "manifest.json"), $fxJson + "`n", $utf8NoBom)

    Compress-Archive -Path (Join-Path $fxStaging "*") -DestinationPath $fxZip -CompressionLevel Optimal
    Remove-Item $fxStaging -Recurse -Force

    $fxKB = [Math]::Round((Get-Item $fxZip).Length / 1KB, 1)
    Write-Output "Created Firefox AMO MV3 package: $fxZip ($fxKB KB)"
}
