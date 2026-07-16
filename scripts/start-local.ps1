$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$Url = "http://127.0.0.1:3000"
$PidFile = Join-Path $Root ".local-dev.pid"
$LogFile = Join-Path $Root ".local-dev.log"

Set-Location -LiteralPath $Root

$machinePath = [System.Environment]::GetEnvironmentVariable("Path", "Machine")
$userPath = [System.Environment]::GetEnvironmentVariable("Path", "User")
$env:Path = "$machinePath;$userPath"

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw "Node.js is not available on PATH."
}

if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) {
  throw "npm.cmd is not available on PATH."
}

if (-not (Test-Path -LiteralPath (Join-Path $Root ".env.local"))) {
  throw ".env.local is missing. Create the safe local environment file before starting."
}

function Test-LocalSite {
  try {
    $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 3
    return ($response.StatusCode -eq 200 -and $response.Content -match "ESMARINE")
  } catch {
    return $false
  }
}

if (Test-LocalSite) {
  Write-Host "ESMARINE is already running at $Url"
  Start-Process $Url
  exit 0
}

$existingConnection = Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
if ($existingConnection) {
  throw "Port 3000 is already in use by PID $($existingConnection.OwningProcess), but it is not serving this project."
}

if (Test-Path -LiteralPath $PidFile) {
  Remove-Item -LiteralPath $PidFile -Force
}

"Starting ESMARINE dev server at $(Get-Date -Format o)" | Set-Content -LiteralPath $LogFile

$command = "npm.cmd run dev >> `"$LogFile`" 2>&1"
$process = Start-Process `
  -FilePath "cmd.exe" `
  -ArgumentList @("/d", "/s", "/c", $command) `
  -WorkingDirectory $Root `
  -WindowStyle Hidden `
  -PassThru

$process.Id | Set-Content -LiteralPath $PidFile

for ($attempt = 1; $attempt -le 90; $attempt++) {
  if (Test-LocalSite) {
    Write-Host "ESMARINE local preview is ready at $Url"
    Write-Host "Development server PID: $($process.Id)"
    Write-Host "Log file: $LogFile"
    Start-Process $Url
    exit 0
  }

  $running = Get-Process -Id $process.Id -ErrorAction SilentlyContinue
  if (-not $running) {
    $tail = if (Test-Path -LiteralPath $LogFile) {
      (Get-Content -LiteralPath $LogFile -Tail 40) -join [Environment]::NewLine
    } else {
      "No log file was written."
    }
    throw "The dev server exited before becoming ready. Recent log output:$([Environment]::NewLine)$tail"
  }

  Start-Sleep -Seconds 1
}

throw "Timed out waiting for $Url. Check $LogFile for details."
