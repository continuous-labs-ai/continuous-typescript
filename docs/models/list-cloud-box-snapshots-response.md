# ListCloudBoxSnapshotsResponse

## Example Usage

```typescript
import { ListCloudBoxSnapshotsResponse } from "@continuous-labs/sdk/models";

let value: ListCloudBoxSnapshotsResponse = {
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
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `data`                                                       | [models.CloudBoxSnapshot](../models/cloud-box-snapshot.md)[] | :heavy_check_mark:                                           | Snapshots in this page.                                      |
| `nextCursor`                                                 | *string*                                                     | :heavy_check_mark:                                           | Cursor for the next page, or null.                           |