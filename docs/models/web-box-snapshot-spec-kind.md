# WebBoxSnapshotSpecKind

The specification of the API Box Snapshot it was built on, or recorded for one built on none. Null when it records none.

## Example Usage

```typescript
import { WebBoxSnapshotSpecKind } from "@continuous-labs/sdk/models";

let value: WebBoxSnapshotSpecKind = "openapi";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"openapi" | "wsdl" | "graphql" | "recorded" | Unrecognized<string>
```