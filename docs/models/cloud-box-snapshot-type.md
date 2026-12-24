# CloudBoxSnapshotType

The cloud the Snapshot emulates. Cloud Boxes take their Snapshot's type.

## Example Usage

```typescript
import { CloudBoxSnapshotType } from "@continuous-labs/sdk/models";

let value: CloudBoxSnapshotType = "gcp";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"aws" | "gcp" | "azure" | Unrecognized<string>
```