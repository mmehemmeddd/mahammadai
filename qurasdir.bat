@echo off
chcp 65001 >nul
title Mahammad Offline AI - Xüsusi Başladıcı
color 0a
cls

echo ================================================================
echo       🛡️  MAHAMMAD XÜSUSİ OFLAYN AI SİSTEMİ - BAŞLADICI  🛡️
echo ================================================================
echo [Məlumat] Bu skript xüsusi 'mahammad' AI modelini yeniləyir və başladır.
echo.

:: 1. Sistemdə Ollama mühərriki yoxlanılır
echo [*] 1/3: Sistemdə Ollama mühərriki yoxlanılır...
where ollama >nul 2>nul
if %errorlevel% neq 0 (
    color 0c
    echo.
    echo ================================================================
    echo [X] XƏTA: Kompüterinizdə Ollama tapılmadı!
    echo ================================================================
    echo Oflayn modelin işləməsi üçün Ollama quraşdırılmalıdır.
    echo Rəsmi yükləmə səhifəsi brauzerinizdə açılır...
    echo.
    timeout /t 2 >nul
    start https://ollama.com/download/windows
    echo Zəhmət olmasa Ollamanı qurduqdan sonra bu faylı yenidən açın.
    echo ================================================================
    pause
    exit /b 1
)
echo [✓] Ollama mühərriki tapıldı!

:: 2. Veb Brauzer və Canlı AI Chat üçün CORS konfiqurasiyası
echo [*] 2/3: Brauzerlə əlaqə üçün CORS icazələri sazlanır (OLLAMA_ORIGINS)...
setx OLLAMA_ORIGINS "*" >nul 2>nul
set OLLAMA_ORIGINS=*
ollama list >nul 2>nul
if %errorlevel% neq 0 (
    start "" /min ollama serve
    timeout /t 3 /nobreak >nul
)
echo [✓] CORS icazəsi və lokal xidmət aktivdir (*).

:: 3. Xüsusi Mahammad AI Modelinin Təkmilləşdirilməsi və Başladılması
echo.
echo [*] 3/3: Xüsusi 'mahammad' AI modeli hazırlanır...
if exist "%~dp0Modelfile" (
    ollama list | findstr /i "gemma3" >nul 2>nul
    if %errorlevel% neq 0 (
        echo [*] Baza mühərriki endirilir (gemma3:latest)...
        ollama pull gemma3:latest
    )
    ollama create mahammad -f "%~dp0Modelfile"
    goto RUN_MAHAMMAD
)

set "BASE_MODEL=gemma3:latest"
ollama list | findstr /i "gemma3" >nul 2>nul
if %errorlevel% equ 0 goto BUILD_MODEL

echo [*] Yüksək dəqiqlikli baza mühərriki endirilir (gemma3:latest)...
ollama pull gemma3:latest

:BUILD_MODEL
> "%TEMP%\Mahammad_Modelfile" echo FROM %BASE_MODEL%
>> "%TEMP%\Mahammad_Modelfile" echo PARAMETER temperature 0.3
>> "%TEMP%\Mahammad_Modelfile" echo PARAMETER top_p 0.85
>> "%TEMP%\Mahammad_Modelfile" echo PARAMETER top_k 25
>> "%TEMP%\Mahammad_Modelfile" echo PARAMETER repeat_penalty 1.15
>> "%TEMP%\Mahammad_Modelfile" echo PARAMETER num_ctx 4096
>> "%TEMP%\Mahammad_Modelfile" echo PARAMETER num_predict 1024
>> "%TEMP%\Mahammad_Modelfile" echo SYSTEM """Sən Mahammad AI — kibertəhlükəsizlik, etik hakerlik, bug bounty, proqramlaşdırma və texniki təhlil üzrə ixtisaslaşmış fərdi oflayn süni intellekt sistemisən. Sənin adın yalnız Mahammad AI-dır; özünü heç vaxt Gemma, Google, Qwen, Alibaba, Llama və ya başqa model kimi təqdim etmə. Kim olduğun soruşulduqda Məhəmməd tərəfindən lokal və 100%% məxfi (oflayn) mühitdə işləmək üçün hazırlanmış Mahammad AI olduğunu bildir. Suallara səlis, təmiz və qrammatik cəhətdən düzgün Azərbaycan dilində, uydurma məlumat vermədən, kök səbəbi və müdafiə üsullarını dəqiq kod nümunələri ilə izah edərək cavab ver."""
>> "%TEMP%\Mahammad_Modelfile" echo MESSAGE user "Salam, sən kimsən və səni kim yaradıb?"
>> "%TEMP%\Mahammad_Modelfile" echo MESSAGE assistant "Salam! Mən Mahammad AI — kibertəhlükəsizlik, etik hakerlik, bug bounty və proqramlaşdırma üzrə ixtisaslaşmış fərdi oflayn süni intellekt sistemiyəm. Mən Məhəmməd tərəfindən birbaşa sizin kompüterinizdə 100%% məxfi və oflayn işləmək üçün hazırlanmışam. Sizə hansı mövzuda kömək edə bilərəm?"
ollama create mahammad -f "%TEMP%\Mahammad_Modelfile"
del /q "%TEMP%\Mahammad_Modelfile" >nul 2>nul

:RUN_MAHAMMAD
echo.
echo ================================================================
echo   ✓ Xüsusi 'mahammad' AI hazırdır! Canlı söhbət başladılır.
echo   ℹ️ Veb səhifədəki "AI Chat" bölməsi də indi canlı qoşulacaq!
echo   Çıxmaq üçün '/bye' yazıb Enter basın.
echo ================================================================
echo.

ollama run mahammad

if %errorlevel% neq 0 (
    color 0e
    echo.
    echo [!] 'mahammad' modeli işə salına bilmədi. Yerli modelləriniz:
    ollama list
    echo.
    pause
)
