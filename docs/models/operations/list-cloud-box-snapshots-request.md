# ListCloudBoxSnapshotsRequest

## Example Usage

```typescript
import { ListCloudBoxSnapshotsRequest } from "@continuous-labs/sdk/models/operations";

let value: ListCloudBoxSnapshotsRequest = {};
```

## Fields

| Field                                                                                                       | Type                                                                                                        | Required                                                                                                    | Description                                                                                                 |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `source`                                                                                                    | [operations.ListCloudBoxSnapshotsSource](../../models/operations/list-cloud-box-snapshots-source.md)        | :heavy_minus_sign:                                                                                          | Only Snapshots with this source.                                                                            |
| `sourceBoxId`                                                                                               | *string*                                                                                                    | :heavy_minus_sign:                                                                                          | Only the Snapshots saved from this Cloud Box.                                                               |
| `metadata`                                                                                                  | Record<string, *string*>                                                                                    | :heavy_minus_sign:                                                                                          | Only Snapshots whose metadata has each given key with the given value, for example metadata[team]=payments. |
| `limit`                                                                                                     | *number*                                                                                                    | :heavy_minus_sign:                                                                                          | Page size. Values below 1 use 50. Values above 200 use 200.                                                 |
| `cursor`                                                                                                    | *string*                                                                                                    | :heavy_minus_sign:                                                                                          | Opaque next_cursor value from a previous page.                                                              |