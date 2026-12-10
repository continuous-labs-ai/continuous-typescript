# CloudBoxSnapshotError

## Example Usage

```typescript
import { CloudBoxSnapshotError } from "@continuous-labs/sdk/models";

let value: CloudBoxSnapshotError = {
  code: "cloudbox_snapshot_failed",
  detail: "<value>",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `code`                                                                                                           | [models.CloudBoxSnapshotErrorCode](../models/cloud-box-snapshot-error-code.md)                                   | :heavy_check_mark:                                                                                               | Stable Cloud Box Snapshot error code: cloudbox_snapshot_failed when the Cloud Box's state could not be captured. |
| `detail`                                                                                                         | *string*                                                                                                         | :heavy_check_mark:                                                                                               | Safe human-readable error detail.                                                                                |