# ListWebBoxBuildsStatus

Only builds with this status.

## Example Usage

```typescript
import { ListWebBoxBuildsStatus } from "@continuous-labs/sdk/models/operations";

let value: ListWebBoxBuildsStatus = "succeeded";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"pending" | "running" | "waiting" | "succeeded" | "failed" | "canceled" | Unrecognized<string>
```