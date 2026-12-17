# ListMcpBoxBuildsStatus

Only builds with this status.

## Example Usage

```typescript
import { ListMcpBoxBuildsStatus } from "@continuous-labs/sdk/models/operations";

let value: ListMcpBoxBuildsStatus = "pending";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"pending" | "running" | "waiting" | "succeeded" | "failed" | "canceled" | Unrecognized<string>
```