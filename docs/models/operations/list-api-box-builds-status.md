# ListApiBoxBuildsStatus

Only builds with this status.

## Example Usage

```typescript
import { ListApiBoxBuildsStatus } from "@continuous-labs/sdk/models/operations";

let value: ListApiBoxBuildsStatus = "failed";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"pending" | "running" | "waiting" | "succeeded" | "failed" | "canceled" | Unrecognized<string>
```