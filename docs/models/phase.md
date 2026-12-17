# Phase

What the build is doing, for display only, or null. The values can change.

## Example Usage

```typescript
import { Phase } from "@continuous-labs/sdk/models";

let value: Phase = "build";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"research" | "build" | "review" | "qa" | "repair" | Unrecognized<string>
```