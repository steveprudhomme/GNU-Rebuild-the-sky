# Validate against the OASIS DITA 1.3 document types shipped with DITA-OT.
param([Parameter(Mandatory=$true)][string]$DtdDirectory)
$ErrorActionPreference = 'Stop'
$grammar = (Resolve-Path -LiteralPath $DtdDirectory).Path
$settings = [System.Xml.XmlReaderSettings]::new()
$settings.DtdProcessing = [System.Xml.DtdProcessing]::Parse
$settings.ValidationType = [System.Xml.ValidationType]::DTD
$settings.XmlResolver = [System.Xml.XmlUrlResolver]::new()
$settings.MaxCharactersFromEntities = 100000000
$count = 0
foreach ($file in Get-ChildItem (Join-Path $PSScriptRoot '../docs/manual') -Recurse -File -Include '*.dita','*.ditamap') {
    # Resolve the standard relative system identifiers in the grammar directory.
    $base = [uri]::new((Join-Path $grammar $file.Name)).AbsoluteUri
    $inputText = [System.IO.StringReader]::new([System.IO.File]::ReadAllText($file.FullName))
    $reader = [System.Xml.XmlReader]::Create($inputText, $settings, $base)
    try {
        while ($reader.Read()) {}
    } catch {
        throw "$($file.FullName) — $($_.Exception.Message)"
    } finally {
        $reader.Dispose()
        $inputText.Dispose()
    }
    $count++
}
if ($count -eq 0) { throw 'No DITA sources found.' }
Write-Output "DITA 1.3 OK ($count)"
