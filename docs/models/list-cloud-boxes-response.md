# ListCloudBoxesResponse

## Example Usage

```typescript
import { ListCloudBoxesResponse } from "@continuous-labs/sdk/models";

let value: ListCloudBoxesResponse = {
  cloudboxes: [
    {
      consoleUrl: "https://breakable-minion.net/",
      createdAt: new Date("2025-12-01T08:45:46.432Z"),
      deletedAt: new Date("2026-07-20T16:11:59.582Z"),
      error: {
        code: "box_quota_exceeded",
        detail: "<value>",
      },
      id: "<id>",
      lastActiveAt: new Date("2025-04-14T19:26:41.811Z"),
      metadata: "<value>",
      name: "<value>",
      snapshotId: "<id>",
      status: "stopping",
      statusChangedAt: new Date("2025-10-08T16:38:12.869Z"),
      type: "aws",
    },
  ],
  nextCursor: "<value>",
};
```

## Fields

| Field                                       | Type                                        | Required                                    | Description                                 |
| ------------------------------------------- | ------------------------------------------- | ------------------------------------------- | ------------------------------------------- |
| `cloudboxes`                                | [models.CloudBox](../models/cloud-box.md)[] | :heavy_check_mark:                          | Cloud Boxes in this page, newest first.     |
| `nextCursor`                                | *string*                                    | :heavy_check_mark:                          | Cursor for the next page, or null.          |