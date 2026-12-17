# ListApiBoxRecordCountsResponse

## Example Usage

```typescript
import { ListApiBoxRecordCountsResponse } from "@continuous-labs/sdk/models/operations";

let value: ListApiBoxRecordCountsResponse = {
  result: {
    data: [
      {
        entity: "<value>",
        recordCount: 699200,
      },
    ],
    nextCursor: "<value>",
  },
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `result`                                                             | [models.BoxRecordCountsPage](../../models/box-record-counts-page.md) | :heavy_check_mark:                                                   | N/A                                                                  |