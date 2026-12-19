# WebBoxSnapshotReference

What the Snapshot was built from: live_app, the vendor's live web app through a login, or screenshots, those in its documents.

## Example Usage

```typescript
import { WebBoxSnapshotReference } from "@continuous-labs/sdk/models";

let value: WebBoxSnapshotReference = "screenshots";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"live_app" | "screenshots" | Unrecognized<string>
```