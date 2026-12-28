@echo off
setlocal DisableDelayedExpansion

cd /d "%~dp0"

set "OUTPUT=_files.txt"

type nul > "%OUTPUT%"

for %%F in (*.svg) do (
    >> "%OUTPUT%" echo .wn-icon-%%~nF { mask-image: url^("#{$icon-path}%%~nF"^); }
)

echo File generated: %OUTPUT%
pause