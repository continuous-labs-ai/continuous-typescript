# ListCloudBoxesResponse

## Example Usage

```typescript
import { ListCloudBoxesResponse } from "@continuous-labs/sdk/models";

let value: ListCloudBoxesResponse = {
  data: [
    {
      connection: {
        consoleUrl: "https://incomparable-pillbox.com",
        env: {
          "key": "<value>",
        },
        type: "aws",
      },
      createdAt: new Date("2024-06-02T04:21:54.266Z"),
      deletedAt: new Date("2026-06-04T12:34:26.079Z"),
      error: {
        code: "<value>",
        detail: "<value>",
      },
      id: "<id>",
      lastActiveAt: new Date("2025-01-18T06:55:54.965Z"),
      metadata: {
        "key": "<value>",
      },
      name: "<value>",
      snapshotId: "<id>",
      status: "running",
      statusChangedAt: new Date("2025-08-07T08:15:36.776Z"),
      type: "aws",
    },
  ],
  nextCursor: "<value>",
};
```

## Fields

| Field                                       | Type                                        | Required                                    | Description                                 |
| ------------------------------------------- | ------------------------------------------- | ------------------------------------------- | ------------------------------------------- |
| `data`                                      | [models.CloudBox](../models/cloud-box.md)[] | :heavy_check_mark:                          | Cloud Boxes in this page.                   |
| `nextCursor`                                | *string*                                    | :heavy_check_mark:                          | Cursor for the next page, or null.          |