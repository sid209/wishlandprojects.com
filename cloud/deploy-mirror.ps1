# Deploys the current wishora web app and API functions to the secondary Pages
# project "wishora" -> https://wishora-aj6.pages.dev, which serves the app at the
# domain root (no /wishora/ path) and points cloud-config at itself.
# It shares the same KV namespace, so wishes and analytics are common to both
# deployments.
#
#   powershell -ExecutionPolicy Bypass -File deploy-mirror.ps1
#
$ErrorActionPreference = 'Stop'
$cloud = $PSScriptRoot
$repo  = Split-Path -Parent $cloud
$dist  = Join-Path $cloud '.mirror'

Remove-Item $dist -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory $dist -Force | Out-Null

# 1. web app -> public/ (without the test suites)
robocopy (Join-Path $repo 'wishora') (Join-Path $dist 'public') /E /XD tests /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy failed ($LASTEXITCODE)" }

# 2. API functions
Copy-Item (Join-Path $cloud 'functions') (Join-Path $dist 'functions') -Recurse -Force

# 3. cloud-config: this domain is both the API base and the app (receiver links point here)
$cfg  = Join-Path $dist 'public\js\cloud-config.js'
$text = [IO.File]::ReadAllText($cfg)
$text = $text -replace "base: '[^']+'", "base: 'https://wishora-aj6.pages.dev'"
$text = $text -replace "site: '[^']+'", "site: 'https://wishora-aj6.pages.dev/'"
[IO.File]::WriteAllText($cfg, $text, (New-Object System.Text.UTF8Encoding $false))

# 4. Pages project config (same KV namespace as wishora-app)
$toml = @"
name = "wishora"
compatibility_date = "2026-12-01"
pages_build_output_dir = "./public"

[[kv_namespaces]]
binding = "WISHORA_KV"
id = "6725a236c8e542459622c06591270e54"
"@
[IO.File]::WriteAllText((Join-Path $dist 'wrangler.toml'), $toml, (New-Object System.Text.UTF8Encoding $false))

# 5. deploy
Push-Location $dist
try {
  wrangler pages deploy public --project-name wishora --branch main --commit-dirty=true
} finally {
  Pop-Location
}
