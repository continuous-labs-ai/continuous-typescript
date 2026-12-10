# CloudBoxErrorCode

Stable Cloud Box error code: cloudbox_start_failed when it did not start, cloudbox_runtime_lost when it was lost while it ran, with its state, and box_quota_exceeded when the Workspace reached its active Cloud Box limit while it started.

## Example Usage

```typescript
import { CloudBoxErrorCode } from "@continuous-labs/sdk/models";

let value: CloudBoxErrorCode = "cloudbox_runtime_lost";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"cloudbox_start_failed" | "cloudbox_runtime_lost" | "box_quota_exceeded" | Unrecognized<string>
```