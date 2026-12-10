# CloudBoxSnapshot

## Example Usage

```typescript
import { CloudBoxSnapshot } from "@continuous-labs/sdk/models";

let value: CloudBoxSnapshot = {
  createdAt: new Date("2026-08-24T15:32:29.612Z"),
  error: {
    code: "cloudbox_snapshot_failed",
    detail: "<value>",
  },
  id: "<id>",
  metadata: "<value>",
  name: "<value>",
  source: "catalog",
  sourceBoxId: "<id>",
  status: "unavailable",
  type: "aws",
};
```

## Fields

| Field                                                                                                                                 | Type                                                                                                                                  | Required                                                                                                                              | Description                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `createdAt`                                                                                                                           | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                         | :heavy_check_mark:                                                                                                                    | Snapshot creation time.                                                                                                               |
| `error`                                                                                                                               | [models.CloudBoxSnapshotError](../models/cloud-box-snapshot-error.md)                                                                 | :heavy_check_mark:                                                                                                                    | N/A                                                                                                                                   |
| `id`                                                                                                                                  | *string*                                                                                                                              | :heavy_check_mark:                                                                                                                    | Snapshot ID.                                                                                                                          |
| `metadata`                                                                                                                            | *any*                                                                                                                                 | :heavy_check_mark:                                                                                                                    | Customer JSON metadata, or null.                                                                                                      |
| `name`                                                                                                                                | *string*                                                                                                                              | :heavy_check_mark:                                                                                                                    | Snapshot name, for example aws for the catalog's empty Snapshot.                                                                      |
| `source`                                                                                                                              | [models.CloudBoxSnapshotSource](../models/cloud-box-snapshot-source.md)                                                               | :heavy_check_mark:                                                                                                                    | catalog for a Snapshot Continuous publishes, box for one saved from a Cloud Box.                                                      |
| `sourceBoxId`                                                                                                                         | *string*                                                                                                                              | :heavy_check_mark:                                                                                                                    | ID of the Cloud Box a saved Snapshot captured, which it keeps after that Cloud Box is deleted, or null for the catalog.               |
| `status`                                                                                                                              | [models.CloudBoxSnapshotStatus](../models/cloud-box-snapshot-status.md)                                                               | :heavy_check_mark:                                                                                                                    | creating while a save runs. A Cloud Box can start from a ready Snapshot. unavailable is a catalog Snapshot a newer revision replaced. |
| `type`                                                                                                                                | [models.CloudBoxSnapshotType](../models/cloud-box-snapshot-type.md)                                                                   | :heavy_check_mark:                                                                                                                    | Platform the Snapshot is compatible with. Cloud Boxes take their Snapshot's type.                                                     |