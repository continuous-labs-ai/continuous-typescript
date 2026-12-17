# ListCloudBoxesResponse

## Example Usage

```typescript
import { ListCloudBoxesResponse } from "@continuous-labs/sdk/models/operations";

let value: ListCloudBoxesResponse = {
  result: {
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
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `result`                                                                   | [models.ListCloudBoxesResponse](../../models/list-cloud-boxes-response.md) | :heavy_check_mark:                                                         | N/A                                                                        |