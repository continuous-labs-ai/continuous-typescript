# WebBoxBuildRequestModel

Model that builds and reviews the Snapshot. Omission means combined without parent_snapshot_id and the parent's model with it.

## Example Usage

```typescript
import { WebBoxBuildRequestModel } from "@continuous-labs/sdk/models";

let value: WebBoxBuildRequestModel = "claude-opus-5-6";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"gpt-6.3-astra" | "gpt-6.2-sol" | "claude-opus-5-5" | "claude-opus-5-6" | "claude-fable-5-2" | "combined" | Unrecognized<string>
```