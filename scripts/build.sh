#!/usr/bin/env bash
set -euo pipefail
node tests/link-checker.js
node tests/seo-audit.js
printf 'Static site build OK: public/\n'
