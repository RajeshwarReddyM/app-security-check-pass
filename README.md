# ShieldOps 3-Fail Demo

This repository is intentionally configured to fail exactly three controls
from the ShieldOps Application Security Baseline.

## Expected failures

- ASB-01 — Hardcoded Secrets Detection
- ASB-02 — Debug Mode Disabled
- ASB-04 — Sensitive Files Excluded

## Expected passes

- ASB-03 — Dependency Lock File
- ASB-05 — Non-Root Docker User

The failing items are intentionally included for local ShieldOps assessment testing.
The credentials shown are fake/demo values.
