# ListCloudBoxSnapshotsResponse

## Example Usage

```typescript
import { ListCloudBoxSnapshotsResponse } from "@continuous-labs/sdk/models";

let value: ListCloudBoxSnapshotsResponse = {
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
  nextCursor: "<value>",
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `data`                                                       | [models.CloudBoxSnapshot](../models/cloud-box-snapshot.md)[] | :heavy_check_mark:                                           | Snapshots in this page.                                      |
| `nextCursor`                                                 | *string*                                                     | :heavy_check_mark:                                           | Cursor for the next page, or null.                           |