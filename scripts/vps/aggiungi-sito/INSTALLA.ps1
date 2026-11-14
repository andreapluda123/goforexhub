# Collega il SIGNAL copier al sito goforexhub.com: i messaggi che ha gia' copiato nel canale VIP vengono inoltrati anche al sito.
# Backup, copia, patch, controllo di sintassi, prova di collegamento, riavvio. Se qualcosa non va rimette il backup e NON riavvia con file rotti.
$desk  = 'C:\Users\Administrator\Desktop'
$dir   = "$desk\telegram-signal-copier-v4-recovery-andrea\telegram-signal-copier"
$src   = Split-Path -Parent $MyInvocation.MyCommand.Path
$stamp = Get-Date -Format yyyyMMdd-HHmmss
$py    = "$dir\.venv\Scripts\python.exe"
$script = 'signal_copier.py'

function Stop-Bot($dir, $script) {
    $venvPy = "$dir\.venv\Scripts\python.exe"
    $procs = Get-CimInstance Win32_Process -Filter "name='python.exe'" |
        Where-Object { $_.ExecutablePath -eq $venvPy -and $_.CommandLine -match [regex]::Escape($script) }
    foreach ($p in $procs) {
        $parent = Get-CimInstance Win32_Process -Filter "ProcessId=$($p.ParentProcessId)" -ErrorAction SilentlyContinue
        if ($parent -and $parent.Name -eq 'cmd.exe') {
            Write-Host "   stop finestra cmd PID $($parent.ProcessId) e figli"
            taskkill /PID $parent.ProcessId /T /F | Out-Null
        } else {
            Write-Host "   stop python PID $($p.ProcessId) e figli"
            taskkill /PID $p.ProcessId /T /F | Out-Null
        }
    }
    if (-not $procs) { Write-Host '   (non era in esecuzione)' }
}

Write-Host '== Collegamento del SIGNAL al sito' -ForegroundColor Cyan
if (-not (Test-Path "$dir\$script")) { Write-Host "   CARTELLA NON TROVATA: $dir" -ForegroundColor Red; exit 1 }
if (-not (Test-Path $py)) { Write-Host "   PYTHON DEL COPIER NON TROVATO: $py" -ForegroundColor Red; exit 1 }

Write-Host ''
Write-Host 'Il copier verra'' riavviato: per qualche secondo non copia. Meglio con il mercato calmo.' -ForegroundColor Yellow
Read-Host 'Premi Invio per continuare (Ctrl+C per annullare)' | Out-Null

# chiave del sito (nel .env del copier, mai dentro i file del programma)
$envFile = "$dir\.env"
$hasKey = (Test-Path $envFile) -and (Select-String -Path $envFile -Pattern '^\s*SITE_INGEST_KEY\s*=\s*\S+' -Quiet)
if (-not $hasKey) {
    $k = (Read-Host 'Incolla la chiave del sito (ROOMS_INGEST_API_KEY) e premi Invio').Trim()
    if (-not $k) { Write-Host '   Nessuna chiave inserita: esco senza cambiare nulla.' -ForegroundColor Red; exit 1 }
    Add-Content -Path $envFile -Value "`r`nSITE_INGEST_KEY=$k"
    Write-Host '   chiave salvata nel .env'
}

$bk = Join-Path $dir "backup-sito-$stamp"
New-Item -ItemType Directory -Path $bk | Out-Null
Copy-Item "$dir\$script" $bk
if (Test-Path "$dir\site_push.py") { Copy-Item "$dir\site_push.py" $bk }
if (Test-Path $envFile) { Copy-Item $envFile $bk }
Write-Host "   backup: $bk"

function Restore-Backup {
    Write-Host '   ERRORE: rimetto il backup' -ForegroundColor Red
    Copy-Item "$bk\$script" $dir -Force
    if (Test-Path "$bk\site_push.py") { Copy-Item "$bk\site_push.py" $dir -Force } else { Remove-Item "$dir\site_push.py" -Force -ErrorAction SilentlyContinue }
}

Stop-Bot $dir $script
Start-Sleep -Seconds 2

Copy-Item "$src\site_push.py" $dir -Force
& $py "$src\applica_patch.py" "$dir\$script"
if ($LASTEXITCODE -ne 0) { Restore-Backup; Start-Process cmd -ArgumentList '/k', "title SIGNAL && cd /d $dir && .venv\Scripts\python.exe $script"; exit 1 }

Push-Location $dir
& $py -c "import ast, sys; [ast.parse(open(f, encoding='utf-8-sig').read()) for f in sys.argv[1:]]; print('   sintassi OK')" $script site_push.py
$ok = ($LASTEXITCODE -eq 0)
if ($ok) {
    Write-Host '   prova di collegamento al sito...'
    & $py "$dir\site_push.py" --selftest
    if ($LASTEXITCODE -ne 0) { Write-Host '   (il sito non ha risposto: il copier funziona lo stesso, il collegamento parte appena il sito e'' pronto)' -ForegroundColor Yellow }
}
Pop-Location
if (-not $ok) { Restore-Backup }

Start-Process cmd -ArgumentList '/k', "title SIGNAL && cd /d $dir && .venv\Scripts\python.exe $script"

Start-Sleep -Seconds 10
Write-Host ''
Write-Host '== Controllo processi' -ForegroundColor Cyan
$n = @(Get-CimInstance Win32_Process -Filter "name='python.exe'" | Where-Object { $_.ExecutablePath -eq $py }).Count
if ($n -gt 0) { Write-Host '   SIGNAL: IN ESECUZIONE' -ForegroundColor Green }
else { Write-Host '   SIGNAL: NON PARTITO - guarda la finestra SIGNAL' -ForegroundColor Red }
Write-Host ''
Write-Host 'FATTO. Nella finestra SIGNAL deve comparire "[sito] collegamento al sito attivo".' -ForegroundColor Green
Write-Host "Per tornare indietro: copia di nuovo i file da $bk nella cartella del copier e riavvia." -ForegroundColor DarkGray
