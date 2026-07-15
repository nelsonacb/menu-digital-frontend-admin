@echo off

REM Ir a la carpeta del frontend admin
cd /d "C:\Cosas\Proyectos\menu-digital\menu-digital-frontend-admin"

echo Verificando que el backend este en ejecucion...

REM Comprobar si el puerto 5000 esta abierto
netstat -ano | findstr ":5000" >nul

if errorlevel 1 (
    echo.
    echo ========================================
    echo ERROR: El backend no esta ejecutandose.
    echo.
    echo Inicie primero el backend ejecutando:
    echo npm run dev
    echo ========================================
    pause
    exit /b
)

echo Backend detectado.

REM Correr
call npm run dev

if errorlevel 1 (
    echo.
    echo Error al compilar el frontend.
    pause
    exit /b
)


pause