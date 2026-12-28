# ListCloudBoxesResponse

## Example Usage

```typescript
import { ListCloudBoxesResponse } from "@continuous-labs/sdk/models";

let value: ListCloudBoxesResponse = {
  data: [
    {
      allowedHosts: [
        "<value 1>",
        "<value 2>",
        "<value 3>",
      ],
      createdAt: new Date("2026-04-14T07:55:35.323Z"),
      deletedAt: new Date("2026-01-05T05:43:27.498Z"),
      error: null,
      id: "<id>",
      lastActiveAt: new Date("2025-03-13T08:26:16.680Z"),
      metadata: {},
      name: "<value>",
      paused: false,
      snapshotId: "<id>",
      status: "deleted",
      statusChangedAt: new Date("2025-01-18T06:55:54.965Z"),
      type: "aws",
    },
  ],
  nextCursor: "<value>",
};
```

## Fields

| Field                                                      | Type                                                       | Required                                                   | Description                                                |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| `data`                                                     | [models.CloudBoxSummary](../models/cloud-box-summary.md)[] | :heavy_check_mark:                                         | Cloud Boxes in this page.                                  |
| `nextCursor`                                               | *string*                                                   | :heavy_check_mark:                                         | Cursor for the next page, or null.                         |