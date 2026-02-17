Write-Host "Cleaning large files and sensitive data from Git history..." -ForegroundColor Yellow

# List of large files to remove from history
$largeFiles = @(
    "audio_processing/rename-bary/Builds.data",
    "audio_processing/rename-bary/f25feca336a95e86627c2b93e305b740.data",
    "characters/character_creator_projects/rosa.ccProject",
    "characters/processing/rosa6.glb",
    "characters/processing/rosa.glb",
    "characters/processing/rosa/rosa2.Fbx",
    "characters/processing/rosa4.glb"
)

# List of files with credentials to remove from history
$sensitiveFiles = @(
    "audio_processing/cloudflare.ps1",
    "audio_processing/cloudflare.sh",
    "audio_processing/labs.js"
)

# Remove large files from entire git history
foreach ($file in $largeFiles) {
    Write-Host "Removing $file from history..." -ForegroundColor Cyan
    git filter-branch --force --index-filter "git rm -rf --cached --ignore-unmatch `"$file`"" --prune-empty --tag-name-filter cat -- --all
}

# Remove sensitive files from entire git history
foreach ($file in $sensitiveFiles) {
    Write-Host "Removing $file from history (contained credentials)..." -ForegroundColor Yellow
    git filter-branch --force --index-filter "git rm -rf --cached --ignore-unmatch `"$file`"" --prune-empty --tag-name-filter cat -- --all
}

Write-Host "`nCleaning up..." -ForegroundColor Yellow

# Clean up the refs and garbage collect
git for-each-ref --format="delete %(refname)" refs/original | git update-ref --stdin
git reflog expire --expire=now --all
git gc --prune=now --aggressive

Write-Host "`nCommitting clean versions..." -ForegroundColor Yellow
git add .gitignore
git add audio_processing/cloudflare.ps1
git add audio_processing/cloudflare.sh
git add audio_processing/labs.js
git commit -m "Update .gitignore and remove credentials from scripts" 2>$null

Write-Host "`nDone! Large files and credentials removed from history." -ForegroundColor Green
Write-Host "Note: You'll need to manually push when ready." -ForegroundColor Yellow
Write-Host "Remember to create audio_processing/.env file with your credentials!" -ForegroundColor Cyan
