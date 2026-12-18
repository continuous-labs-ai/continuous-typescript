# MCPBoxSummaryStatus

starting while its runtime boots; running while it serves MCP; stopping while it releases its runtime; stopped when it holds no runtime; deleted in a list of deleted MCP Boxes.

## Example Usage

```typescript
import { MCPBoxSummaryStatus } from "@continuous-labs/sdk/models";

let value: MCPBoxSummaryStatus = "stopped";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"starting" | "running" | "stopping" | "stopped" | "deleted" | Unrecognized<string>
```