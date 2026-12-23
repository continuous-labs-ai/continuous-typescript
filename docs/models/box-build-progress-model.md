# BoxBuildProgressModel

The model the builder and reviewer run on, or combined. The values can change.

## Example Usage

```typescript
import { BoxBuildProgressModel } from "@continuous-labs/sdk/models";

let value: BoxBuildProgressModel = "gpt-6.2-sol";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"gpt-6.3-astra" | "gpt-6.2-sol" | "claude-opus-5-5" | "claude-opus-5-6" | "claude-fable-5-2" | "combined" | Unrecognized<string>
```