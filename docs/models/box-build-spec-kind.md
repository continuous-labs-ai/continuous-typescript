# BoxBuildSpecKind

The specification the build reads, or null until it has read one: recorded for a Web Box build on no API Box Snapshot.

## Example Usage

```typescript
import { BoxBuildSpecKind } from "@continuous-labs/sdk/models";

let value: BoxBuildSpecKind = "openapi";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"openapi" | "wsdl" | "graphql" | "recorded" | Unrecognized<string>
```