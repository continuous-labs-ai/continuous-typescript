# CreateMCPBoxRequest

## Example Usage

```typescript
import { CreateMCPBoxRequest } from "@continuous-labs/sdk/models";

let value: CreateMCPBoxRequest = {
  apiBoxId: "<id>",
  snapshotId: "<id>",
};
```

## Fields

| Field                                                                                                                               | Type                                                                                                                                | Required                                                                                                                            | Description                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `apiBoxId`                                                                                                                          | *string*                                                                                                                            | :heavy_check_mark:                                                                                                                  | An API Box of the workspace, started from the API Box Snapshot the MCP Box Snapshot was built against.                              |
| `metadata`                                                                                                                          | Record<string, *string*>                                                                                                            | :heavy_minus_sign:                                                                                                                  | Customer metadata. A string to string map: up to 50 keys, keys up to 40 characters, values up to 500 characters, and 16 KiB in all. |
| `name`                                                                                                                              | *string*                                                                                                                            | :heavy_minus_sign:                                                                                                                  | Name for the MCP Box. Omission generates a name.                                                                                    |
| `snapshotId`                                                                                                                        | *string*                                                                                                                            | :heavy_check_mark:                                                                                                                  | A ready MCP Box Snapshot of the workspace or the catalog.                                                                           |