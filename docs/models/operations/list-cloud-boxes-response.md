# ListCloudBoxesResponse

## Example Usage

```typescript
import { ListCloudBoxesResponse } from "@continuous-labs/sdk/models/operations";

let value: ListCloudBoxesResponse = {
  result: {
    data: [
      {
        createdAt: new Date("2026-05-09T17:49:05.796Z"),
        deletedAt: new Date("2025-03-24T07:50:16.255Z"),
        error: {
          code: "<value>",
          detail: "<value>",
        },
        id: "<id>",
        lastActiveAt: new Date("2024-03-01T06:44:19.817Z"),
        metadata: {
          "key": "<value>",
        },
        name: "<value>",
        snapshotId: "<id>",
        status: "deleted",
        statusChangedAt: new Date("2026-06-04T12:34:26.079Z"),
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