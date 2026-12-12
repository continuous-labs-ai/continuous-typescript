# MCPBoxSnapshotSource

catalog for a Snapshot Continuous publishes, build for one built in the workspace, box for one saved from an MCP Box. A clone keeps the source of the Snapshot it copies.

## Example Usage

```typescript
import { MCPBoxSnapshotSource } from "@continuous-labs/sdk/models";

let value: MCPBoxSnapshotSource = "catalog";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"catalog" | "build" | "box" | Unrecognized<string>
```