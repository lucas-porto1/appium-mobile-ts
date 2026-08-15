#!/usr/bin/env bash

set -euo pipefail

adb logcat -c || true

test_exit=0
npm test || test_exit=$?

if [[ "$test_exit" -ne 0 ]]; then
  mkdir -p reports/failure-artifacts
  adb logcat -d -v threadtime > reports/failure-artifacts/device-logcat.txt 2>&1 || true
fi

exit "$test_exit"
