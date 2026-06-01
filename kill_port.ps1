$p = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue
if ($p) {
    Stop-Process -Id $p.OwningProcess -Force
    Write-Host "Killed process on port 8000"
} else {
    Write-Host "No process on port 8000"
}
