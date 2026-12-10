# CloudBoxSnapshotStatus

creating while a save runs. A Cloud Box can start from a ready Snapshot. unavailable is a catalog Snapshot a newer revision replaced.

## Example Usage

```typescript
import { CloudBoxSnapshotStatus } from "@continuous-labs/sdk/models";

let value: CloudBoxSnapshotStatus = "unavailable";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"creating" | "ready" | "failed" | "unavailable" | Unrecognized<string>
```