param(
    [int]$Port = 8080,
    [string]$Directory = $PSScriptRoot
)

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)

try {
    $listener.Start()
    Write-Host "================================================="
    Write-Host " Noor Layers MFG Portal & AI OS Server running!"
    Write-Host " URL: $prefix"
    Write-Host " Admin Portal: ${prefix}admin.html"
    Write-Host " Serving directory: $Directory"
    Write-Host " Press Ctrl+C to stop the server"
    Write-Host "================================================="

    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $urlPath = $request.Url.LocalPath.TrimStart('/')

        if ($urlPath -eq "api/inquiry") {
            $reader = New-Object System.IO.StreamReader($request.InputStream, $request.ContentEncoding)
            $body = $reader.ReadToEnd()
            $reader.Close()
            Write-Host "[LOCAL API INQUIRY RECEIVED]" -ForegroundColor Yellow
            Write-Host $body -ForegroundColor Cyan

            $jsonResp = '{"success":true,"message":"Thank you for your inquiry. We have received your request and will contact you soon."}'
            $bytes = [System.Text.Encoding]::UTF8.GetBytes($jsonResp)
            $response.ContentType = "application/json; charset=utf-8"
            $response.StatusCode = 200
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
            $response.Close()
            continue
        }

        if ($urlPath -eq "api/chat") {
            $reader = New-Object System.IO.StreamReader($request.InputStream, $request.ContentEncoding)
            $body = $reader.ReadToEnd()
            $reader.Close()
            Write-Host "[LOCAL CHAT REQUEST]" -ForegroundColor Magenta
            
            $replyMsg = "Hello! Noor Layers MFG specializes in custom hoodies, leather jackets, tracksuits, and sportswear with private label branding. How many pieces do you need and what style are you looking for?"
            if ($body -match "(?i)price|cost|quote|how much|rate") {
                $replyMsg = "Our pricing is customized based on quantity, fabric GSM, embroidery/printing specs, and delivery location. Please share your required pieces and design to receive an exact quotation!"
            } elseif ($body -match "(?i)moq|minimum") {
                $replyMsg = "Our standard MOQ starts from just 25 to 50 pieces per style/color, including custom branding, woven labels, and custom fit grading."
            } elseif ($body -match "(?i)sample") {
                $replyMsg = "Yes! We manufacture custom pre-production physical samples with your branding before bulk production. Sample turnaround is 7-10 days."
            } elseif ($body -match "(?i)contact|whatsapp|phone") {
                $replyMsg = "You can contact Ismail Bhatti directly on WhatsApp at +92 315 4533297 or email ismailbatti1234@gmail.com."
            } elseif ($body -match "(?i)hoodie|jacket|leather") {
                $replyMsg = "Yes! We manufacture heavyweight French terry hoodies and genuine leather / varsity jackets with custom embroidery, puff print, and lining."
            }

            $escapedReply = $replyMsg.Replace('"', '\"')
            $jsonResp = "{`"message`":`"$escapedReply`"}"
            $bytes = [System.Text.Encoding]::UTF8.GetBytes($jsonResp)
            $response.ContentType = "application/json; charset=utf-8"
            $response.StatusCode = 200
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
            $response.Close()
            continue
        }

        if ([string]::IsNullOrWhiteSpace($urlPath)) {
            $urlPath = "index.html"
        }

        $decodedPath = [System.Uri]::UnescapeDataString($urlPath)
        $filePath = Join-Path $Directory $decodedPath

        if (-not (Test-Path -Path $filePath -PathType Leaf)) {
            if (($urlPath -eq "index.html" -or $urlPath -eq "") -and (Test-Path (Join-Path $Directory "code.html"))) {
                $filePath = Join-Path $Directory "code.html"
            }
        }

        if (Test-Path -Path $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $mime = switch ($ext) {
                ".html" { "text/html; charset=utf-8" }
                ".htm"  { "text/html; charset=utf-8" }
                ".css"  { "text/css; charset=utf-8" }
                ".js"   { "application/javascript; charset=utf-8" }
                ".json" { "application/json; charset=utf-8" }
                ".png"  { "image/png" }
                ".jpg"  { "image/jpeg" }
                ".jpeg" { "image/jpeg" }
                ".gif"  { "image/gif" }
                ".svg"  { "image/svg+xml" }
                ".ico"  { "image/x-icon" }
                ".md"   { "text/markdown; charset=utf-8" }
                default { "application/octet-stream" }
            }

            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentType = $mime
            $response.ContentLength64 = $bytes.Length
            $response.StatusCode = 200
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
            $response.OutputStream.Close()
            Write-Host "[200 OK] $($request.HttpMethod) $($request.Url.LocalPath) -> $ext"
        } else {
            $response.StatusCode = 404
            $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $decodedPath")
            $response.ContentType = "text/plain; charset=utf-8"
            $response.ContentLength64 = $notFound.Length
            $response.OutputStream.Write($notFound, 0, $notFound.Length)
            $response.OutputStream.Close()
            Write-Host "[404 Not Found] $($request.HttpMethod) $($request.Url.LocalPath)"
        }
    }
} catch {
    Write-Host "Server error: $_"
} finally {
    if ($listener.IsListening) {
        $listener.Stop()
    }
    $listener.Close()
}