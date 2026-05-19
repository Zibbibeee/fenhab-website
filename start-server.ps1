param(
  [int]$Port = 4173
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Types = @{
  ".html" = "text/html; charset=utf-8"
  ".css" = "text/css; charset=utf-8"
  ".js" = "text/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".jpg" = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png" = "image/png"
  ".webp" = "image/webp"
}

$Address = [System.Net.IPAddress]::Parse("127.0.0.1")
$Server = [System.Net.Sockets.TcpListener]::new($Address, $Port)
$Server.Start()
Write-Host "FENHAB site running at http://localhost:$Port/en/"

function Get-SiteFile([string]$UrlPath) {
  $RequestPath = [Uri]::UnescapeDataString($UrlPath.Split("?")[0].TrimStart("/"))
  if ([string]::IsNullOrWhiteSpace($RequestPath)) {
    $RequestPath = "index.html"
  }

  $Candidate = Join-Path $Root $RequestPath
  $ResolvedRoot = [System.IO.Path]::GetFullPath($Root)
  $ResolvedCandidate = [System.IO.Path]::GetFullPath($Candidate)

  if (-not $ResolvedCandidate.StartsWith($ResolvedRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
    return $null
  }
  if ((Test-Path -LiteralPath $ResolvedCandidate -PathType Container)) {
    $ResolvedCandidate = Join-Path $ResolvedCandidate "index.html"
  }
  if (-not (Test-Path -LiteralPath $ResolvedCandidate -PathType Leaf)) {
    $ResolvedCandidate = Join-Path $Root "index.html"
  }
  return $ResolvedCandidate
}

try {
  while ($true) {
    $Client = $Server.AcceptTcpClient()
    try {
      $Stream = $Client.GetStream()
      $Buffer = New-Object byte[] 8192
      $Count = $Stream.Read($Buffer, 0, $Buffer.Length)
      if ($Count -le 0) {
        $Client.Close()
        continue
      }

      $Request = [System.Text.Encoding]::ASCII.GetString($Buffer, 0, $Count)
      $FirstLine = ($Request -split "`r?`n")[0]
      $Parts = $FirstLine -split " "
      $File = if ($Parts.Length -ge 2) { Get-SiteFile $Parts[1] } else { $null }

      if ($null -eq $File) {
        $Body = [System.Text.Encoding]::UTF8.GetBytes("Forbidden")
        $Header = "HTTP/1.1 403 Forbidden`r`nContent-Length: $($Body.Length)`r`nConnection: close`r`n`r`n"
      }
      else {
        $Body = [System.IO.File]::ReadAllBytes($File)
        $Extension = [System.IO.Path]::GetExtension($File).ToLowerInvariant()
        $ContentType = if ($Types.ContainsKey($Extension)) { $Types[$Extension] } else { "application/octet-stream" }
        $Header = "HTTP/1.1 200 OK`r`nContent-Type: $ContentType`r`nContent-Length: $($Body.Length)`r`nConnection: close`r`n`r`n"
      }

      $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
      $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
      $Stream.Write($Body, 0, $Body.Length)
    }
    finally {
      $Client.Close()
    }
  }
}
finally {
  $Server.Stop()
}
