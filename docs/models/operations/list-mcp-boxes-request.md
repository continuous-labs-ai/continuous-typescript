# ListMcpBoxesRequest

## Example Usage

```typescript
import { ListMcpBoxesRequest } from "@continuous-labs/sdk/models/operations";

let value: ListMcpBoxesRequest = {};
```

## Fields

| Field                                                                                                       | Type                                                                                                        | Required                                                                                                    | Description                                                                                                 |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `status`                                                                                                    | [operations.ListMcpBoxesStatus](../../models/operations/list-mcp-boxes-status.md)                           | :heavy_minus_sign:                                                                                          | Only MCP Boxes with this status.                                                                            |
| `snapshotId`                                                                                                | *string*                                                                                                    | :heavy_minus_sign:                                                                                          | Only MCP Boxes that serve this Snapshot.                                                                    |
| `metadata`                                                                                                  | Record<string, *string*>                                                                                    | :heavy_minus_sign:                                                                                          | Only MCP Boxes whose metadata has each given key with the given value, for example metadata[team]=payments. |
| `limit`                                                                                                     | *number*                                                                                                    | :heavy_minus_sign:                                                                                          | Page size. Values below 1 use 50. Values above 200 use 200.                                                 |
| `cursor`                                                                                                    | *string*                                                                                                    | :heavy_minus_sign:                                                                                          | Opaque next_cursor value from a previous page.                                                              |
| `deleted`                                                                                                   | *boolean*                                                                                                   | :heavy_minus_sign:                                                                                          | List only the MCP Boxes deleted in the last 14 days, in place of those not deleted.                         |