# Скрипт для тестирования API сервиса пользователей
# Использование: .\test-api.ps1

$baseUrl = "http://localhost:3000/api"
$global:token = ""
$global:userId = ""

function Test-Health {
    Write-Host "`n=== Проверка работоспособности сервера ===" -ForegroundColor Cyan
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:3000/health" -Method Get
        Write-Host "✓ Сервер работает: $($response.status)" -ForegroundColor Green
        Write-Host "  Время: $($response.timestamp)" -ForegroundColor Gray
        return $true
    }
    catch {
        Write-Host "✗ Сервер не отвечает. Убедитесь, что он запущен: npm run dev" -ForegroundColor Red
        return $false
    }
}

function Test-Register {
    Write-Host "`n=== Регистрация пользователя ===" -ForegroundColor Cyan
    
    $email = "test" + (Get-Random) + "@example.com"
    
    $body = @{
        firstName = "Иван"
        lastName = "Тестов"
        middleName = "Тестович"
        dateOfBirth = "1990-01-15"
        email = $email
        password = "password123"
    } | ConvertTo-Json

    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/auth/register" -Method Post -Body $body -ContentType "application/json"
        Write-Host "✓ Пользователь зарегистрирован: $email" -ForegroundColor Green
        Write-Host "  ID: $($response.data.user.id)" -ForegroundColor Gray
        Write-Host "  Email: $($response.data.user.email)" -ForegroundColor Gray
        Write-Host "  Role: $($response.data.user.role)" -ForegroundColor Gray
        
        $script:global:token = $response.data.token
        $script:global:userId = $response.data.user.id
        
        Write-Host "  Token сохранен!" -ForegroundColor Yellow
        return $response
    }
    catch {
        Write-Host "✗ Ошибка регистрации: $($_.Exception.Message)" -ForegroundColor Red
        if ($_.ErrorDetails.Message) {
            Write-Host "  Детали: $($_.ErrorDetails.Message)" -ForegroundColor Red
        }
        return $null
    }
}

function Test-Login {
    param(
        [string]$email = "test@example.com",
        [string]$password = "password123"
    )
    
    Write-Host "`n=== Авторизация ===" -ForegroundColor Cyan
    
    $body = @{
        email = $email
        password = $password
    } | ConvertTo-Json

    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/auth/login" -Method Post -Body $body -ContentType "application/json"
        Write-Host "✓ Успешная авторизация: $email" -ForegroundColor Green
        
        $script:global:token = $response.data.token
        $script:global:userId = $response.data.user.id
        
        Write-Host "  Token сохранен!" -ForegroundColor Yellow
        return $response
    }
    catch {
        Write-Host "✗ Ошибка авторизации: $($_.Exception.Message)" -ForegroundColor Red
        if ($_.ErrorDetails.Message) {
            Write-Host "  Детали: $($_.ErrorDetails.Message)" -ForegroundColor Red
        }
        return $null
    }
}

function Test-GetUser {
    param(
        [string]$id = $global:userId,
        [string]$authToken = $global:token
    )
    
    if (-not $authToken) {
        Write-Host "✗ Требуется токен авторизации" -ForegroundColor Red
        return $null
    }
    
    Write-Host "`n=== Получение пользователя по ID ===" -ForegroundColor Cyan
    
    $headers = @{
        Authorization = "Bearer $authToken"
    }

    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/users/$id" -Method Get -Headers $headers
        Write-Host "✓ Пользователь получен" -ForegroundColor Green
        Write-Host "  Имя: $($response.data.firstName) $($response.data.lastName)" -ForegroundColor Gray
        Write-Host "  Email: $($response.data.email)" -ForegroundColor Gray
        Write-Host "  Статус: $($response.data.status)" -ForegroundColor Gray
        return $response
    }
    catch {
        Write-Host "✗ Ошибка получения пользователя: $($_.Exception.Message)" -ForegroundColor Red
        if ($_.ErrorDetails.Message) {
            Write-Host "  Детали: $($_.ErrorDetails.Message)" -ForegroundColor Red
        }
        return $null
    }
}

function Test-GetAllUsers {
    param(
        [string]$authToken = $global:token
    )
    
    if (-not $authToken) {
        Write-Host "✗ Требуется токен авторизации" -ForegroundColor Red
        return $null
    }
    
    Write-Host "`n=== Получение списка пользователей ===" -ForegroundColor Cyan
    Write-Host "  (Требуется роль ADMIN)" -ForegroundColor Yellow
    
    $headers = @{
        Authorization = "Bearer $authToken"
    }

    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/users" -Method Get -Headers $headers
        Write-Host "✓ Получено пользователей: $($response.count)" -ForegroundColor Green
        foreach ($user in $response.data) {
            Write-Host "  - $($user.email) ($($user.role))" -ForegroundColor Gray
        }
        return $response
    }
    catch {
        Write-Host "✗ Ошибка получения списка: $($_.Exception.Message)" -ForegroundColor Red
        if ($_.ErrorDetails.Message) {
            Write-Host "  Детали: $($_.ErrorDetails.Message)" -ForegroundColor Red
        }
        return $null
    }
}

function Test-ToggleUserStatus {
    param(
        [string]$id = $global:userId,
        [string]$authToken = $global:token
    )
    
    if (-not $authToken) {
        Write-Host "✗ Требуется токен авторизации" -ForegroundColor Red
        return $null
    }
    
    Write-Host "`n=== Изменение статуса пользователя ===" -ForegroundColor Cyan
    
    $headers = @{
        Authorization = "Bearer $authToken"
    }

    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/users/$id/status" -Method Patch -Headers $headers
        Write-Host "✓ Статус пользователя изменен" -ForegroundColor Green
        Write-Host "  Новый статус: $($response.data.status)" -ForegroundColor Gray
        return $response
    }
    catch {
        Write-Host "✗ Ошибка изменения статуса: $($_.Exception.Message)" -ForegroundColor Red
        if ($_.ErrorDetails.Message) {
            Write-Host "  Детали: $($_.ErrorDetails.Message)" -ForegroundColor Red
        }
        return $null
    }
}

function Run-AllTests {
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "  ТЕСТИРОВАНИЕ API СЕРВИСА ПОЛЬЗОВАТЕЛЕЙ" -ForegroundColor Cyan
    Write-Host "========================================" -ForegroundColor Cyan
    
    # Проверка сервера
    if (-not (Test-Health)) {
        Write-Host "`nСервер не запущен. Запустите: npm run dev" -ForegroundColor Red
        return
    }
    
    # Регистрация
    Test-Register
    
    # Получение пользователя
    if ($global:token -and $global:userId) {
        Start-Sleep -Seconds 1
        Test-GetUser
        
        # Изменение статуса
        Start-Sleep -Seconds 1
        Test-ToggleUserStatus
        Start-Sleep -Seconds 1
        Test-ToggleUserStatus
    }
    
    Write-Host "`n========================================" -ForegroundColor Cyan
    Write-Host "  ТЕСТИРОВАНИЕ ЗАВЕРШЕНО" -ForegroundColor Cyan
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "`nДля получения списка пользователей нужна роль ADMIN." -ForegroundColor Yellow
    Write-Host "Используйте Prisma Studio для изменения роли: npm run prisma:studio" -ForegroundColor Yellow
}

# Экспорт функций
Export-ModuleMember -Function Test-Health, Test-Register, Test-Login, Test-GetUser, Test-GetAllUsers, Test-ToggleUserStatus, Run-AllTests

# Если скрипт запущен напрямую, выполнить все тесты
if ($MyInvocation.InvocationName -ne '.') {
    Run-AllTests
}

