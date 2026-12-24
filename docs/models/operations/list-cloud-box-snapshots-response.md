# ListCloudBoxSnapshotsResponse

## Example Usage

```typescript
import { ListCloudBoxSnapshotsResponse } from "@continuous-labs/sdk/models/operations";

let value: ListCloudBoxSnapshotsResponse = {
  result: {
    data: [
      {
        createdAt: new Date("2025-03-29T01:31:27.554Z"),
        id: "<id>",
        metadata: {
          "key": "<value>",
          "key1": "<value>",
        },
        name: "<value>",
        source: "catalog",
        sourceBoxId: "<id>",
        status: "coming_soon",
        type: "aws",
      },
    ],
    nextCursor: null,
  },
};
```

## Fields

| Field                                                                                     | Type                                                                                      | Required                                                                                  | Description                                                                               |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `result`                                                                                  | [models.ListCloudBoxSnapshotsResponse](../../models/list-cloud-box-snapshots-response.md) | :heavy_check_mark:                                                                        | N/A                                                                                       |