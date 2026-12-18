# ListAPIBoxesResponse

## Example Usage

```typescript
import { ListAPIBoxesResponse } from "@continuous-labs/sdk/models";

let value: ListAPIBoxesResponse = {
  data: [
    {
      createdAt: new Date("2026-08-22T21:50:38.640Z"),
      deletedAt: new Date("2026-12-16T09:34:12.386Z"),
      error: {
        code: "<value>",
        detail: "<value>",
      },
      id: "<id>",
      includeSampleData: true,
      lastActiveAt: new Date("2026-03-23T12:05:34.390Z"),
      metadata: {
        "key": "<value>",
      },
      name: "<value>",
      snapshotId: "<id>",
      status: "stopped",
      statusChangedAt: new Date("2025-10-19T07:57:27.123Z"),
    },
  ],
  nextCursor: "<value>",
};
```

## Fields

| Field                                                  | Type                                                   | Required                                               | Description                                            |
| ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ |
| `data`                                                 | [models.APIBoxSummary](../models/api-box-summary.md)[] | :heavy_check_mark:                                     | API Boxes in this page.                                |
| `nextCursor`                                           | *string*                                               | :heavy_check_mark:                                     | Cursor for the next page, or null.                     |