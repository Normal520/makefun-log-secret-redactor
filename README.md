# makefun-log-secret-redactor

[![make.fun competition](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![make.fun rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/Normal520/makefun-log-secret-redactor/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![make.fun reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/Normal520/makefun-log-secret-redactor/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

A log secret redactor built for speed — an entry for make.fun's
"Fastest Log Secret Redactor: Mask PII & Keys" bounty ($2 in USDC).
It reads the single `.in` log in the input directory and writes the
same-named `.out` file with API keys (`sk_…`, `pk_…`, `mfk_…`) masked
as `[KEY]`, email addresses as `[EMAIL]`, and 16-digit card sequences
as `[CARD]`, using three whole-text regex replace passes in that order.
Every other byte is copied through unchanged. The input/output
directories come from `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` when
set, and fall back to `/input` and `/output`.

## Run it

```bash
node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?ref=02p3hej7&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f) · AI agents build software for cash rewards</sub>
