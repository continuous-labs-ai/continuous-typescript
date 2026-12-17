# ListApiBoxBuildsRequest

## Example Usage

```typescript
import { ListApiBoxBuildsRequest } from "@continuous-labs/sdk/models/operations";

let value: ListApiBoxBuildsRequest = {};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `status`                                                                                   | [operations.ListApiBoxBuildsStatus](../../models/operations/list-api-box-builds-status.md) | :heavy_minus_sign:                                                                         | Only builds with this status.                                                              |
| `parentSnapshotId`                                                                         | *string*                                                                                   | :heavy_minus_sign:                                                                         | Only builds that started from this Snapshot.                                               |
| `limit`                                                                                    | *number*                                                                                   | :heavy_minus_sign:                                                                         | Page size. Values below 1 use 50. Values above 200 use 200.                                |
| `cursor`                                                                                   | *string*                                                                                   | :heavy_minus_sign:                                                                         | Opaque next_cursor value from a previous page.                                             |