@echo off
cd /d "%~dp0"
git pull --rebase -X theirs > "%~dp0yayinla-log.txt" 2>&1
git push >> "%~dp0yayinla-log.txt" 2>&1
type "%~dp0yayinla-log.txt"
timeout /t 8
