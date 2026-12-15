#Requires -Version 5.1
<#
.SYNOPSIS
Build an isolated Windows Forms demo for manual Computer Use acceptance.
.DESCRIPTION
No DSH configuration, credentials, global input or model calls are required.
The window contains fictional data. Closing it discards all data.
#>
[CmdletBinding()]
param([switch]$BuildOnly)

$ErrorActionPreference = 'Stop'
$source = Join-Path $PSScriptRoot 'DesktopFixture.cs'
$compiler = @('Framework64', 'Framework') | ForEach-Object {
    Join-Path $env:WINDIR "Microsoft.NET\$_\v4.0.30319\csc.exe"
} | Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } | Select-Object -First 1
if (!$compiler) { throw 'Windows with the .NET Framework 4.x C# compiler is required.' }

$folder = Join-Path ([IO.Path]::GetTempPath()) ('DSH-Bot-Lab-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $folder | Out-Null
$exe = Join-Path $folder 'DSHBotLab.exe'
& $compiler /nologo /optimize+ /target:winexe "/out:$exe" /reference:System.Drawing.dll /reference:System.Windows.Forms.dll $source
if ($LASTEXITCODE -ne 0 -or !(Test-Path -LiteralPath $exe -PathType Leaf)) {
    throw 'Could not build DesktopFixture.cs'
}
Write-Output $exe
if (!$BuildOnly) {
    # The visible, disposable form is the target the user asked to interact with.
    Start-Process -FilePath $exe -WorkingDirectory $folder
}
