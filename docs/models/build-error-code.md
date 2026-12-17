# BuildErrorCode

Stable failure code. live_credential_rejected and live_rate_limited are builds that waited for their live system and were not resumed within 7 days.

## Example Usage

```typescript
import { BuildErrorCode } from "@continuous-labs/sdk/models";

let value: BuildErrorCode = "specification_invalid";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"specification_invalid" | "live_credential_rejected" | "live_rate_limited" | "service_unavailable" | "time_limit" | "build_failed" | Unrecognized<string>
```