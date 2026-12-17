# APIBoxBuildRequestSpecKind

Source specification format. Omission detects the format; GraphQL SDL needs graphql, and a GraphQL introspection result is stored as SDL.

## Example Usage

```typescript
import { APIBoxBuildRequestSpecKind } from "@continuous-labs/sdk/models";

let value: APIBoxBuildRequestSpecKind = "wsdl";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"openapi" | "wsdl" | "graphql" | Unrecognized<string>
```