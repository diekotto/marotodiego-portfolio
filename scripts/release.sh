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
[[ -f out/index.html ]] || { echo "Build produced no out/index.html" >&2; exit 1; }

echo "==> Uploading HTML (no-cache)"
aws s3 sync out/ "$BUCKET" ${dryrun[@]+"${dryrun[@]}"} --region "$REGION" \
  --cache-control "max-age=0,no-cache,no-store,must-revalidate" \
  --exclude "*" --include "*.html"

echo "==> Uploading assets (immutable, deleting stale files)"
aws s3 sync out/ "$BUCKET" ${dryrun[@]+"${dryrun[@]}"} --region "$REGION" \
  --delete --cache-control "max-age=31536000, immutable" --exclude "*.html"

# Next exports metadata images (opengraph-image, apple-icon) as extensionless PNGs at stable paths.
# sync can't infer their type and marks them immutable, so re-upload them as no-cache image/png.
echo "==> Fixing content-type of generated images"
for img in opengraph-image apple-icon; do
  [[ -f "out/$img" ]] || { echo "Expected out/$img not found" >&2; exit 1; }
  aws s3 cp "out/$img" "${BUCKET}${img}" ${dryrun[@]+"${dryrun[@]}"} --region "$REGION" \
    --content-type image/png --cache-control "max-age=0,no-cache,no-store,must-revalidate"
done

if [[ -n "${CLOUDFRONT_DISTRIBUTION_ID:-}" && "${DRYRUN:-}" != "1" ]]; then
  echo "==> Invalidating CloudFront ${CLOUDFRONT_DISTRIBUTION_ID}"
  aws cloudfront create-invalidation --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" --paths "/*" >/dev/null
fi

echo "==> Done: https://www.marotodiego.com"
