# ListCloudBoxSnapshotsResponse

## Example Usage

```typescript
import { ListCloudBoxSnapshotsResponse } from "@continuous-labs/sdk/models";

let value: ListCloudBoxSnapshotsResponse = {
  nextCursor: "<value>",
  snapshots: [],
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `nextCursor`                                                 | *string*                                                     | :heavy_check_mark:                                           | Cursor for the next page, or null.                           |
| `snapshots`                                                  | [models.CloudBoxSnapshot](../models/cloud-box-snapshot.md)[] | :heavy_check_mark:                                           | Snapshots in this page, newest first.                        |