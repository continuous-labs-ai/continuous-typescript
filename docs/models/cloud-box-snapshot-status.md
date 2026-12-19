# CloudBoxSnapshotStatus

ready: Cloud Boxes can start from it. unavailable: a newer revision replaced this catalog Snapshot; Cloud Boxes started from it still name it in snapshot_id, but new ones cannot start from it. Lists return ready Snapshots only.

## Example Usage

```typescript
import { CloudBoxSnapshotStatus } from "@continuous-labs/sdk/models";

let value: CloudBoxSnapshotStatus = "unavailable";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"ready" | "unavailable" | Unrecognized<string>
```