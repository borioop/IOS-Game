$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$jobs = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot 'prompts.json') | ConvertFrom-Json
$out = Join-Path $PSScriptRoot 'Odsluch'
New-Item -ItemType Directory -Force -Path $out | Out-Null
Write-Host 'ONE TOUCH / ElevenLabs - generowanie zuzywa kredyty.'
$mode = Read-Host '1 = test rekawic, 2 = wszystkie brakujace nagrania (do 29), Enter = wyjscie'
if ($mode -notin '1','2') { exit }
$secret = Read-Host 'Wklej nowy klucz ElevenLabs i nacisnij Enter' -AsSecureString
if (!$secret.Length) { exit }
$cred = New-Object System.Net.NetworkCredential('api',$secret)
try {
 foreach ($entry in $jobs.PSObject.Properties) {
  $name = $entry.Name
  if ($name -notmatch '^[a-z0-9_]+$' -or ($mode -eq '1' -and $name -ne 'glove')) { continue }
  $file = Join-Path $out ($name + '.mp3')
  if (Test-Path $file) { continue }
  Write-Host "Generowanie $name"
  $body = $entry.Value | ConvertTo-Json -Compress
  $result = Invoke-WebRequest -UseBasicParsing -Method Post -Uri 'https://api.elevenlabs.io/v1/sound-generation' -MaximumRedirection 0 -Headers @{'xi-api-key'=$cred.Password;Accept='audio/mpeg'} -ContentType 'application/json' -Body ([Text.Encoding]::UTF8.GetBytes($body)) -OutFile "$file.part" -PassThru
  if ($result.Headers['Content-Type'] -notlike 'audio/*' -or (Get-Item "$file.part").Length -lt 100) { throw 'Audio' }
  Move-Item "$file.part" $file
 }
 Invoke-Item $out
} catch {
 $code = $_.Exception.Response.StatusCode
 Write-Host "Blad $code. Sprawdz polaczenie, dostep Sound Effects i kredyty."
 if ($file) { Remove-Item "$file.part" -ErrorAction SilentlyContinue }
} finally {
 $cred = $null
 $secret.Dispose()
}
