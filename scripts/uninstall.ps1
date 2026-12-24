<#
.SYNOPSIS
  Remove Mistbay theme, native glass plugin, and motion snippet from an Obsidian vault.
  Never touches your notes or other plugins.
#>
param(
    [Parameter(Mandatory = $true)]
    [string]$VaultPath
)

$ErrorActionPreference = "Stop"
$ObsidianDir = Join-Path $VaultPath ".obsidian"

$Targets = @(
    (Join-Path $ObsidianDir "themes\Mistbay"),
    (Join-Path $ObsidianDir "plugins\mistbay-glass"),
    (Join-Path $ObsidianDir "snippets\Mistbay-motion.css")
)

foreach ($t in $Targets) {
    if (Test-Path -LiteralPath $t) {
        Remove-Item -LiteralPath $t -Recurse -Force
        Write-Host "[Removed] $t" -ForegroundColor Yellow
    }
}

Write-Host "[Done] Mistbay files removed. Restart Obsidian if the native glass window is still active." -ForegroundColor Green
