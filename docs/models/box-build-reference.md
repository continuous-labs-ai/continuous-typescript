# BoxBuildReference

For a Web Box build, what it builds from; null otherwise.

## Example Usage

```typescript
import { BoxBuildReference } from "@continuous-labs/sdk/models";

let value: BoxBuildReference = "screenshots";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"live_app" | "screenshots" | Unrecognized<string>
```