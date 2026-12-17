# ListWebBoxBuildsRequest

## Example Usage

```typescript
import { ListWebBoxBuildsRequest } from "@continuous-labs/sdk/models/operations";

let value: ListWebBoxBuildsRequest = {};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `status`                                                                                   | [operations.ListWebBoxBuildsStatus](../../models/operations/list-web-box-builds-status.md) | :heavy_minus_sign:                                                                         | Only builds with this status.                                                              |
| `parentSnapshotId`                                                                         | *string*                                                                                   | :heavy_minus_sign:                                                                         | Only builds that started from this Snapshot.                                               |
| `limit`                                                                                    | *number*                                                                                   | :heavy_minus_sign:                                                                         | Page size. Values below 1 use 50. Values above 200 use 200.                                |
| `cursor`                                                                                   | *string*                                                                                   | :heavy_minus_sign:                                                                         | Opaque next_cursor value from a previous page.                                             |