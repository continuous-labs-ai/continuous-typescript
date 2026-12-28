# ListCloudBoxSnapshotsResponse

## Example Usage

```typescript
import { ListCloudBoxSnapshotsResponse } from "@continuous-labs/sdk/models/operations";

let value: ListCloudBoxSnapshotsResponse = {
  result: {
    data: [
      {
        allowedHosts: [
          "<value 1>",
        ],
        createdAt: new Date("2025-08-26T22:03:11.737Z"),
        id: "<id>",
        metadata: {
          "key": "<value>",
        },
        name: "<value>",
        source: "catalog",
        sourceBoxId: "<id>",
        status: "ready",
        type: "aws",
      },
    ],
    nextCursor: "<value>",
  },
};
```

## Fields

| Field                                                                                     | Type                                                                                      | Required                                                                                  | Description                                                                               |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `result`                                                                                  | [models.ListCloudBoxSnapshotsResponse](../../models/list-cloud-box-snapshots-response.md) | :heavy_check_mark:                                                                        | N/A                                                                                       |