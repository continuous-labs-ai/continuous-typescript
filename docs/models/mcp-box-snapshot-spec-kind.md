# MCPBoxSnapshotSpecKind

The specification of the API Box Snapshot it was built against, or null until the build has read it.

## Example Usage

```typescript
import { MCPBoxSnapshotSpecKind } from "@continuous-labs/sdk/models";

let value: MCPBoxSnapshotSpecKind = "openapi";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"openapi" | "graphql" | Unrecognized<string>
```