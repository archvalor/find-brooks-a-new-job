param(
  [switch]$Commit
)

$ErrorActionPreference = "Continue"
$repo = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
$log = Join-Path $PSScriptRoot "sync-chats.log"
$git = "C:\Users\Arch Valor\AppData\Local\Programs\Git\cmd\git.exe"
$gh = "C:\Program Files\GitHub CLI\gh.exe"

function Write-SyncLog([string]$Message) {
  $line = "{0} {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $Message
  Add-Content -Path $log -Value $line -Encoding UTF8
}

try {
  if ([Console]::IsInputRedirected) {
    $null = [Console]::In.ReadToEnd()
  }
} catch {}

$sources = @(
  @{ Name = "cursor"; Path = "C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts" },
  @{ Name = "grok"; Path = "C:\Users\Arch Valor\.grok\agent-host-daemon\projects\C-Users-Arch-Valor-Desktop-find-brooks-a-new-job\agent-transcripts" }
)

foreach ($src in $sources) {
  if (-not (Test-Path $src.Path)) { continue }
  $dest = Join-Path $repo ("chats\" + $src.Name)
  New-Item -ItemType Directory -Force -Path $dest | Out-Null
  Copy-Item -Path (Join-Path $src.Path "*") -Destination $dest -Recurse -Force
}

$canvasSrc = "C:\Users\Arch Valor\.cursor\projects\c-Users-Arch-Valor-Desktop-find-brooks-a-new-job\canvases"
$canvasDest = Join-Path $repo "canvases"
if (Test-Path $canvasSrc) {
  New-Item -ItemType Directory -Force -Path $canvasDest | Out-Null
  Get-ChildItem -Path $canvasSrc -File | Where-Object {
    $_.Name -like "*.canvas.tsx" -or $_.Name -like "*.canvas.status.json"
  } | ForEach-Object {
    Copy-Item -Path $_.FullName -Destination (Join-Path $canvasDest $_.Name) -Force
  }
}

$secretPattern = 'ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|glpat-[A-Za-z0-9_-]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|BEGIN (RSA |OPENSSH )?PRIVATE KEY|xox[baprs]-'
$chatRoot = Join-Path $repo "chats"
if (Test-Path $chatRoot) {
  Get-ChildItem -Path $chatRoot -Recurse -File | ForEach-Object {
    $text = [System.IO.File]::ReadAllText($_.FullName)
    if ($text -match $secretPattern) {
      Remove-Item -Path $_.FullName -Force
      Write-SyncLog ("removed secret-looking file " + $_.FullName)
    }
  }
}

if (-not $Commit) {
  Write-SyncLog "copied chats and canvases"
  exit 0
}

if (-not (Test-Path $git)) {
  Write-SyncLog "git not found"
  exit 0
}

Set-Location $repo
& $git add -A -- chats canvases conversation.md intake.md README.md land-utilities-watch.md toyota-crown-watch.md house-on-the-lot-watch.md birthday-cabin-watch.md camry-hybrid-xse-watch.md rv-casita-watch.md .cursor
$status = & $git status --porcelain
if (-not $status) {
  Write-SyncLog "nothing to commit"
  exit 0
}

$env:GIT_AUTHOR_NAME = "Brooks"
$env:GIT_AUTHOR_EMAIL = "365254785+archvalor@users.noreply.github.com"
$env:GIT_COMMITTER_NAME = "Brooks"
$env:GIT_COMMITTER_EMAIL = "365254785+archvalor@users.noreply.github.com"
& $git commit -m "Sync find brooks a new job chats to GitHub."
if ($LASTEXITCODE -ne 0) {
  Write-SyncLog "commit failed"
  exit 0
}

$branch = (& $git rev-parse --abbrev-ref HEAD).Trim()
& $git -c credential.helper= -c "credential.helper=!gh auth git-credential" push origin $branch
if ($LASTEXITCODE -ne 0) {
  Write-SyncLog ("push failed for " + $branch)
  exit 0
}

Write-SyncLog ("pushed " + $branch)
exit 0
