$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$PidFile = Join-Path $Root ".local-dev.pid"

Set-Location -LiteralPath $Root

if (-not (Test-Path -LiteralPath $PidFile)) {
  Write-Host "No ESMARINE local dev PID file was found."
  exit 0
}

$rawPid = (Get-Content -LiteralPath $PidFile -TotalCount 1).Trim()
if (-not ($rawPid -match "^\d+$")) {
  Remove-Item -LiteralPath $PidFile -Force
  throw "The local dev PID file was invalid and has been removed."
}

$rootPid = [int]$rawPid
$rootProcess = Get-Process -Id $rootPid -ErrorAction SilentlyContinue
if (-not $rootProcess) {
  Remove-Item -LiteralPath $PidFile -Force
  Write-Host "The saved ESMARINE dev process is no longer running."
  exit 0
}

function Get-ChildProcessIds {
  param([int]$ParentId)

  $children = Get-CimInstance Win32_Process -Filter "ParentProcessId = $ParentId" -ErrorAction SilentlyContinue
  foreach ($child in $children) {
    [int]$child.ProcessId
    Get-ChildProcessIds -ParentId ([int]$child.ProcessId)
  }
}

$processIds = @()
$processIds += Get-ChildProcessIds -ParentId $rootPid
$processIds += $rootPid
$processIds = $processIds | Select-Object -Unique

foreach ($processId in $processIds) {
  $process = Get-Process -Id $processId -ErrorAction SilentlyContinue
  if ($process) {
    Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
  }
}

Remove-Item -LiteralPath $PidFile -Force
Write-Host "Stopped ESMARINE local dev server process $rootPid."
