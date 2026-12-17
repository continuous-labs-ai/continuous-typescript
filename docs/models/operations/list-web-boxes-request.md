# ListWebBoxesRequest

## Example Usage

```typescript
import { ListWebBoxesRequest } from "@continuous-labs/sdk/models/operations";

let value: ListWebBoxesRequest = {};
```

## Fields

| Field                                                                                                       | Type                                                                                                        | Required                                                                                                    | Description                                                                                                 |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `status`                                                                                                    | [operations.ListWebBoxesStatus](../../models/operations/list-web-boxes-status.md)                           | :heavy_minus_sign:                                                                                          | Only Web Boxes with this status.                                                                            |
| `snapshotId`                                                                                                | *string*                                                                                                    | :heavy_minus_sign:                                                                                          | Only Web Boxes started from this Snapshot.                                                                  |
| `metadata`                                                                                                  | Record<string, *string*>                                                                                    | :heavy_minus_sign:                                                                                          | Only Web Boxes whose metadata has each given key with the given value, for example metadata[team]=payments. |
| `limit`                                                                                                     | *number*                                                                                                    | :heavy_minus_sign:                                                                                          | Page size. Values below 1 use 50. Values above 200 use 200.                                                 |
| `cursor`                                                                                                    | *string*                                                                                                    | :heavy_minus_sign:                                                                                          | Opaque next_cursor value from a previous page.                                                              |
| `deleted`                                                                                                   | *boolean*                                                                                                   | :heavy_minus_sign:                                                                                          | List only the Web Boxes deleted in the last 14 days, in place of those not deleted.                         |