<#
.SYNOPSIS
  Install Mistbay 2.0 (Theme + Native Liquid Glass Plugin + Motion Snippet) into an Obsidian vault.
.EXAMPLE
  .\scripts\install.ps1 -VaultPath "D:\MyVault"
#>
param(
    [Parameter(Mandatory = $true)]
    [string]$VaultPath,

    [switch]$SkipPlugin,
    [switch]$SkipMotion
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path -LiteralPath $VaultPath)) {
    throw "Vault path not found: $VaultPath"
}

$RepoRoot = Split-Path -Parent $PSScriptRoot
$ObsidianDir = Join-Path $VaultPath ".obsidian"
if (-not (Test-Path -LiteralPath $ObsidianDir)) {
    New-Item -ItemType Directory -Path $ObsidianDir -Force | Out-Null
}

# 1. Install Theme
$ThemeDest = Join-Path $ObsidianDir "themes\Mistbay"
New-Item -ItemType Directory -Path $ThemeDest -Force | Out-Null
Copy-Item -Path (Join-Path $RepoRoot "theme\*") -Destination $ThemeDest -Recurse -Force
Write-Host "[OK] Theme installed to: $ThemeDest" -ForegroundColor Green

# 2. Install Native Glass Plugin
if (-not $SkipPlugin) {
    $PluginDest = Join-Path $ObsidianDir "plugins\mistbay-glass"
    New-Item -ItemType Directory -Path $PluginDest -Force | Out-Null
    Copy-Item -Path (Join-Path $RepoRoot "plugin\manifest.json") -Destination $PluginDest -Force
    Copy-Item -Path (Join-Path $RepoRoot "plugin\main.js") -Destination $PluginDest -Force
    Write-Host "[OK] Plugin installed to: $PluginDest" -ForegroundColor Green
}

# 3. Install Optional Motion Snippet
if (-not $SkipMotion) {
    $SnippetDest = Join-Path $ObsidianDir "snippets"
    New-Item -ItemType Directory -Path $SnippetDest -Force | Out-Null
    Copy-Item -Path (Join-Path $RepoRoot "snippets\Mistbay-motion.css") -Destination $SnippetDest -Force
    Write-Host "[OK] Motion snippet installed to: $(Join-Path $SnippetDest 'Mistbay-motion.css')" -ForegroundColor Green
}

Write-Host ""
Write-Host "Next steps inside Obsidian:" -ForegroundColor Cyan
Write-Host "  1. Settings -> Appearance -> Theme -> Select 'Mistbay' (supports Light & Dark)"
Write-Host "  2. Settings -> Appearance -> CSS snippets -> Enable 'Mistbay-motion' (optional)"
Write-Host "  3. Settings -> Community plugins -> Enable 'Mistbay Glass' for native Acrylic/Mica translucency"
