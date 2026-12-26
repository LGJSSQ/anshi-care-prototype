Set-Location -LiteralPath $PSScriptRoot
Write-Output "请用浏览器打开 http://127.0.0.1:8787/"
python -m http.server 8787 --bind 127.0.0.1
