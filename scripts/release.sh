#!/usr/bin/env bash
# Build the static site and deploy it to S3. Deploys are manual and local only (no CI).
#
# Usage: npm run release
# Env:
#   AWS_PROFILE                 AWS CLI profile to use (optional, defaults to the CLI's default chain)
#   DRYRUN=1                    show what would be uploaded/deleted without touching the bucket
#   CLOUDFRONT_DISTRIBUTION_ID  if set, invalidate /* after the upload

set -euo pipefail

BUCKET="s3://md-eu-west-1-portfolio/"
REGION="eu-west-1"

cd "$(dirname "$0")/.."

command -v aws >/dev/null || { echo "aws CLI not found" >&2; exit 1; }
aws sts get-caller-identity --region "$REGION" >/dev/null || { echo "No valid AWS credentials (check AWS_PROFILE / SSO login)" >&2; exit 1; }

dryrun=()
[[ "${DRYRUN:-}" == "1" ]] && dryrun=(--dryrun) && echo "==> DRY RUN: nothing will be changed"

echo "==> Building"
npm ci
npm run build
for file in index.html robots.txt sitemap.xml opengraph-image apple-icon; do
  [[ -f "out/$file" ]] || { echo "Expected out/$file not found" >&2; exit 1; }
done

# Next exports metadata images (opengraph-image, apple-icon, …) as extensionless PNGs.
# Discover them instead of listing routes by hand (while-read: macOS ships bash 3.2, no mapfile).
generated_images=()
while IFS= read -r img; do generated_images+=("$img"); done < <(cd out && find . -type f ! -name '*.*' ! -path './_next/*' | sed 's#^\./##' | sort)

no_cache="max-age=0,no-cache,no-store,must-revalidate"

# _next/static is never pruned (no --delete): old chunks stay so cached HTML keeps working.
echo "==> Uploading build assets (immutable)"
aws s3 sync out/_next/static/ "${BUCKET}_next/static/" ${dryrun[@]+"${dryrun[@]}"} --region "$REGION" \
  --cache-control "max-age=31536000, immutable"

echo "==> Uploading HTML and other stable URLs (no-cache)"
aws s3 sync out/ "$BUCKET" ${dryrun[@]+"${dryrun[@]}"} --region "$REGION" \
  --delete --cache-control "$no_cache" --exclude '_next/static/*' \
  --exclude 'robots.txt' --exclude 'sitemap.xml' \
  --exclude 'opengraph-image' --exclude '*/opengraph-image' --exclude 'apple-icon'

# Next exports metadata images as extensionless PNGs at stable paths.
echo "==> Uploading generated PNGs (no-cache)"
for img in "${generated_images[@]}"; do
  aws s3 cp "out/$img" "${BUCKET}${img}" ${dryrun[@]+"${dryrun[@]}"} --region "$REGION" \
    --content-type image/png --cache-control "$no_cache"
done

# Force metadata replacement even when S3 sync would skip an unchanged object.
echo "==> Uploading crawler metadata (no-cache)"
aws s3 cp out/robots.txt "${BUCKET}robots.txt" ${dryrun[@]+"${dryrun[@]}"} --region "$REGION" \
  --content-type text/plain --cache-control "$no_cache"
aws s3 cp out/sitemap.xml "${BUCKET}sitemap.xml" ${dryrun[@]+"${dryrun[@]}"} --region "$REGION" \
  --content-type application/xml --cache-control "$no_cache"

if [[ -n "${CLOUDFRONT_DISTRIBUTION_ID:-}" && "${DRYRUN:-}" != "1" ]]; then
  echo "==> Invalidating CloudFront ${CLOUDFRONT_DISTRIBUTION_ID}"
  aws cloudfront create-invalidation --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" --paths "/*" >/dev/null
fi

echo "==> Done: https://www.marotodiego.com"
