# ListWebBoxRecordsResponse

## Example Usage

```typescript
import { ListWebBoxRecordsResponse } from "@continuous-labs/sdk/models/operations";

let value: ListWebBoxRecordsResponse = {
  result: {
    data: [
      {
        "key": "<value>",
        "key1": "<value>",
      },
      {
        "key": "<value>",
        "key1": "<value>",
      },
    ],
    nextCursor: "<value>",
  },
};
```

## Fields

| Field                                                     | Type                                                      | Required                                                  | Description                                               |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| `result`                                                  | [models.BoxRecordsPage](../../models/box-records-page.md) | :heavy_check_mark:                                        | N/A                                                       |