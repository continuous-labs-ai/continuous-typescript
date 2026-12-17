# BoxBuildStatus

pending until the build starts; running while it builds; waiting while it waits for the requester, as waiting describes; succeeded, failed and canceled are final.

## Example Usage

```typescript
import { BoxBuildStatus } from "@continuous-labs/sdk/models";

let value: BoxBuildStatus = "pending";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"pending" | "running" | "waiting" | "succeeded" | "failed" | "canceled" | Unrecognized<string>
```