[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidatePattern('^[a-z0-9]+(?:-[a-z0-9]+)*$')]
    [string]$Skill,

    [Parameter(Mandatory = $true)]
    [string]$ProjectPath
)

$ErrorActionPreference = 'Stop'
$collectionRoot = Split-Path -Parent $PSScriptRoot
$skillSource = Join-Path $collectionRoot "skills/$Skill"
$manifest = Get-Content -LiteralPath (Join-Path $collectionRoot 'data/sources.lock.json') -Raw | ConvertFrom-Json
if ($Skill -notin @($manifest.skills.name)) {
    throw "Unknown bundled skill: $Skill. Select a folder listed in README.md."
}
if (-not (Test-Path -LiteralPath (Join-Path $skillSource 'SKILL.md') -PathType Leaf)) {
    throw "Incomplete skill folder: $skillSource"
}
$project = Get-Item -LiteralPath $ProjectPath
if (-not $project.PSIsContainer -or $project.PSProvider.Name -ne 'FileSystem') {
    throw 'ProjectPath must be an existing filesystem directory.'
}
$skillsParent = Join-Path $project.FullName '.claude/skills'
$destination = Join-Path $skillsParent $Skill
if (Test-Path -LiteralPath $destination) {
    throw "A skill already exists at $destination. Review it manually; nothing was overwritten."
}
New-Item -ItemType Directory -Path $skillsParent -Force | Out-Null
Copy-Item -LiteralPath $skillSource -Destination $destination -Recurse
Write-Output "Copied $Skill to $destination"
Write-Output "Open this project in Claude Code and invoke /$Skill with a concrete task."
Write-Output 'Dependencies were not installed. Review SKILL.md before running its tools.'
