# WebBoxSnapshotSpecKind

The specification the Snapshot was built from: that of the API Box Snapshot it was built on, or recorded for one built on none, whose spec names the app's origin. Null until the build has read it.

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