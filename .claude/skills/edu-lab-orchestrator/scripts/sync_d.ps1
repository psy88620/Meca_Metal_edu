# C 작업 사본 → D 사본 복사 (*.html, assets, fonts, img) 후 같아졌는지 확인
# D 경로는 .claude/d_path.txt 첫 줄 (개인 경로라 git에 올리지 않음)
$ErrorActionPreference = 'Stop'
$src = (Resolve-Path "$PSScriptRoot\..\..\..\..").Path
$cfg = Join-Path $src '.claude\d_path.txt'
if (-not (Test-Path $cfg)) { throw ".claude\d_path.txt 없음 — D 사본 경로를 첫 줄에 적을 것" }
$dst = (Get-Content $cfg -Encoding utf8 -TotalCount 1).Trim()
if (-not (Test-Path $dst)) { throw "D 사본 폴더 없음: $dst" }

Copy-Item (Join-Path $src '*.html') $dst -Force
foreach ($d in 'assets', 'fonts', 'img') { Copy-Item (Join-Path $src $d) $dst -Recurse -Force }

$diff = Get-ChildItem $src -Recurse -File -Include *.html, *.css, *.js, *.woff2, *.webp, *.png, *.jpg |
  Where-Object { $_.FullName -notmatch '\\(\.git|\.claude|_workspace)' } |
  Where-Object {
    $rel = $_.FullName.Substring($src.Length + 1); $t = Join-Path $dst $rel
    -not (Test-Path $t) -or (Get-FileHash $_.FullName).Hash -ne (Get-FileHash $t).Hash
  }
if ($diff) { $diff | ForEach-Object { "다름: $($_.Name)" }; exit 1 }
"D 사본 반영 완료: $dst"
