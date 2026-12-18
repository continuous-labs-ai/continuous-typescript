# ListMCPBoxesResponse

## Example Usage

```typescript
import { ListMCPBoxesResponse } from "@continuous-labs/sdk/models";

let value: ListMCPBoxesResponse = {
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
};
```

## Fields

| Field                                                  | Type                                                   | Required                                               | Description                                            |
| ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ |
| `data`                                                 | [models.MCPBoxSummary](../models/mcp-box-summary.md)[] | :heavy_check_mark:                                     | MCP Boxes in this page.                                |
| `nextCursor`                                           | *string*                                               | :heavy_check_mark:                                     | Cursor for the next page, or null.                     |