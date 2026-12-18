# CloudBoxSnapshot

## Example Usage

```typescript
import { CloudBoxSnapshot } from "@continuous-labs/sdk/models";

let value: CloudBoxSnapshot = {
  createdAt: new Date("2026-08-24T15:32:29.612Z"),
  id: "<id>",
  metadata: {
    "key": "<value>",
    "key1": "<value>",
    "key2": "<value>",
  },
  name: "<value>",
  source: "catalog",
  sourceBoxId: "<id>",
  status: "ready",
  type: "aws",
};
```

## Fields

| Field                                                                                                                  | Type                                                                                                                   | Required                                                                                                               | Description                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `createdAt`                                                                                                            | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                          | :heavy_check_mark:                                                                                                     | Snapshot creation time.                                                                                                |
| `id`                                                                                                                   | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | Cloud Box Snapshot ID.                                                                                                 |
| `metadata`                                                                                                             | Record<string, *string*>                                                                                               | :heavy_check_mark:                                                                                                     | Customer metadata, empty when none.                                                                                    |
| `name`                                                                                                                 | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | Snapshot name, for example aws for the catalog's empty Snapshot. The ID is its identity, and names need not be unique. |
| `source`                                                                                                               | [models.CloudBoxSnapshotSource](../models/cloud-box-snapshot-source.md)                                                | :heavy_check_mark:                                                                                                     | catalog for a Snapshot Continuous publishes, box for one saved from a Cloud Box.                                       |
| `sourceBoxId`                                                                                                          | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | The Cloud Box the Snapshot was saved from, which it keeps after that Cloud Box is deleted, or null for the catalog.    |
| `status`                                                                                                               | [models.CloudBoxSnapshotStatus](../models/cloud-box-snapshot-status.md)                                                | :heavy_check_mark:                                                                                                     | Always ready: Cloud Boxes can start from every Snapshot these paths return.                                            |
| `type`                                                                                                                 | [models.CloudBoxSnapshotType](../models/cloud-box-snapshot-type.md)                                                    | :heavy_check_mark:                                                                                                     | The cloud the Snapshot emulates. Cloud Boxes take their Snapshot's type.                                               |