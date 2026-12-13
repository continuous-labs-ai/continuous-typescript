# BuildErrorCode

Stable build error code. live_credential_rejected is a build that waited for its rejected live credentials and was not resumed within 7 days; live_rate_limited is one that waited for the live system's rate limit and was not resumed within 7 days. save_failed is a save of a Box that could not finish, and state_too_large a save whose state is over the 1 GiB state limit.

## Example Usage

```typescript
import { BuildErrorCode } from "@continuous-labs/sdk/models";

let value: BuildErrorCode = "build_failed";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"build_failed" | "build_canceled" | "specification_validation_failed" | "live_credential_rejected" | "live_rate_limited" | "save_failed" | "state_too_large" | Unrecognized<string>
```