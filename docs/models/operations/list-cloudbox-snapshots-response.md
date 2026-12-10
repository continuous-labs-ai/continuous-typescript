# ListCloudboxSnapshotsResponse

## Example Usage

```typescript
import { ListCloudboxSnapshotsResponse } from "@continuous-labs/sdk/models/operations";

let value: ListCloudboxSnapshotsResponse = {
  result: {
    nextCursor: "<value>",
    snapshots: [
      {
        createdAt: new Date("2024-02-24T08:04:22.841Z"),
        error: {
          code: "cloudbox_snapshot_failed",
          detail: "<value>",
        },
        id: "<id>",
        metadata: "<value>",
        name: "<value>",
        source: "catalog",
        sourceBoxId: "<id>",
        status: "creating",
        type: "aws",
      },
    ],
  },
};
```

## Fields

| Field                                                                                     | Type                                                                                      | Required                                                                                  | Description                                                                               |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `result`                                                                                  | [models.ListCloudBoxSnapshotsResponse](../../models/list-cloud-box-snapshots-response.md) | :heavy_check_mark:                                                                        | N/A                                                                                       |