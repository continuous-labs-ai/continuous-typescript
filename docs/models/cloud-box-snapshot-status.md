# CloudBoxSnapshotStatus

ready: Cloud Boxes can start from it. unavailable: a newer revision replaced this catalog Snapshot; Cloud Boxes started from it still name it in snapshot_id, but new ones cannot start from it. coming_soon: a catalog Snapshot of a cloud that is not available yet; no Cloud Box can start from it. Lists return ready Snapshots unless status asks for coming_soon.

## Example Usage

```typescript
import { CloudBoxSnapshotStatus } from "@continuous-labs/sdk/models";

let value: CloudBoxSnapshotStatus = "coming_soon";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"ready" | "unavailable" | "coming_soon" | Unrecognized<string>
```