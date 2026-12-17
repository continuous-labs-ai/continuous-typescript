# ListMcpBoxesResponse

## Example Usage

```typescript
import { ListMcpBoxesResponse } from "@continuous-labs/sdk/models/operations";

let value: ListMcpBoxesResponse = {
  result: {
    data: [
      {
        apiBoxId: "<id>",
        connection: {
          endpoint: "https://golden-derby.org/",
          token: "<value>",
          type: "mcp",
        },
        createdAt: new Date("2026-12-10T14:30:55.659Z"),
        deletedAt: new Date("2025-06-06T00:59:53.427Z"),
        error: {
          code: "<value>",
          detail: "<value>",
        },
        id: "<id>",
        lastActiveAt: new Date("2024-07-22T06:57:50.451Z"),
        metadata: {},
        name: "<value>",
        snapshotId: "<id>",
        status: "deleted",
        statusChangedAt: new Date("2025-11-14T02:59:59.991Z"),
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