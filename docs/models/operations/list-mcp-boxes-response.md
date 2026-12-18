# ListMcpBoxesResponse

## Example Usage

```typescript
import { ListMcpBoxesResponse } from "@continuous-labs/sdk/models/operations";

let value: ListMcpBoxesResponse = {
  result: {
    data: [
      {
        apiBoxId: "<id>",
        createdAt: new Date("2024-08-18T14:33:54.811Z"),
        deletedAt: new Date("2024-12-22T05:01:47.200Z"),
        error: {
          code: "<value>",
          detail: "<value>",
        },
        id: "<id>",
        lastActiveAt: new Date("2026-08-07T06:43:13.559Z"),
        metadata: {
          "key": "<value>",
          "key1": "<value>",
          "key2": "<value>",
        },
        name: "<value>",
        snapshotId: "<id>",
        status: "stopping",
        statusChangedAt: new Date("2025-07-23T19:09:09.244Z"),
      },
    ],
    nextCursor: "<value>",
  },
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `result`                                                               | [models.ListMCPBoxesResponse](../../models/list-mcp-boxes-response.md) | :heavy_check_mark:                                                     | N/A                                                                    |