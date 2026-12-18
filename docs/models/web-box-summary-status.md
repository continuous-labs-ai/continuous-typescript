# WebBoxSummaryStatus

starting while its runtime boots; running while it serves its app; stopping while it saves its state; stopped when it holds no runtime; deleted in a list of deleted Web Boxes. A start resumes the saved state.

## Example Usage

```typescript
import { WebBoxSummaryStatus } from "@continuous-labs/sdk/models";

let value: WebBoxSummaryStatus = "deleted";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"starting" | "running" | "stopping" | "stopped" | "deleted" | Unrecognized<string>
```