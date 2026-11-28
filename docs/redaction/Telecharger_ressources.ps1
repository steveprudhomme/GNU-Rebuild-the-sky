# Téléchargement des ressources gratuites officielles
# Exécuter avec PowerShell : powershell -ExecutionPolicy Bypass -File .\Telecharger_ressources.ps1
$ErrorActionPreference = 'Stop'
$base = Split-Path -Parent $MyInvocation.MyCommand.Path
$manifest = Get-Content (Join-Path $base 'inventaire.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$success = 0; $fail = 0
foreach ($entry in $manifest) {
  $folder = Join-Path $base ($entry.dossier.Replace('/', [IO.Path]::DirectorySeparatorChar))
  New-Item -ItemType Directory -Force -Path $folder | Out-Null
  $dest = Join-Path $folder $entry.fichier
  Write-Host ('Téléchargement / Download: ' + $entry.titre)
  $part = $dest + '.part'
  try {
    Invoke-WebRequest -Uri $entry.url -OutFile $part -UseBasicParsing -MaximumRedirection 6 -TimeoutSec 120
    if ((Get-Item $part).Length -lt 100) { throw 'Fichier vide ou trop petit.' }
    if ($entry.format -eq 'pdf') {
      $f = [IO.File]::OpenRead($part); try { $b = New-Object byte[] 5; [void]$f.Read($b,0,5); if ([Text.Encoding]::ASCII.GetString($b) -ne '%PDF-') { throw 'Réponse non PDF.' } } finally { $f.Dispose() }
    }
    if ($entry.format -eq 'html') {
      $page = Get-Content $part -Raw -Encoding UTF8
      if ($page -notmatch '<html|<!DOCTYPE') { throw 'Réponse non HTML.' }
    }
    Move-Item -LiteralPath $part -Destination $dest -Force
    Write-Host ('  OK : '+ $dest) -ForegroundColor Green; $success++
  } catch {
    Write-Warning ('ÉCHEC / FAILED: ' + $entry.url + ' (' + $_.Exception.Message + ')')
    if (Test-Path -LiteralPath $part) { Remove-Item -LiteralPath $part -Force }
    $fail++
  }
}
Write-Host "Succès / Successful: $success. Échecs / Failed: $fail."
Write-Host 'En cas d’échec, ouvrez le fichier .url correspondant ou consultez inventaire.csv. / If a download fails, open its .url shortcut or check inventaire.csv.'

if ($fail -gt 0) { exit 1 }
