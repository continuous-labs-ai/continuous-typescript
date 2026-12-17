# ListAPIBoxSnapshotsResponse

## Example Usage

```typescript
import { ListAPIBoxSnapshotsResponse } from "@continuous-labs/sdk/models";

let value: ListAPIBoxSnapshotsResponse = {
  data: [],
  nextCursor: null,
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `data`                                                   | [models.APIBoxSnapshot](../models/api-box-snapshot.md)[] | :heavy_check_mark:                                       | Snapshots in this page.                                  |
| `nextCursor`                                             | *string*                                                 | :heavy_check_mark:                                       | Cursor for the next page, or null.                       |