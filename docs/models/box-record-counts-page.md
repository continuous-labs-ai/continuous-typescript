# BoxRecordCountsPage

## Example Usage

```typescript
import { BoxRecordCountsPage } from "@continuous-labs/sdk/models";

let value: BoxRecordCountsPage = {
  data: [
    {
      entity: "<value>",
      recordCount: 699200,
    },
  ],
  nextCursor: "<value>",
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `data`                                                                     | [models.BoxRecordCount](../models/box-record-count.md)[]                   | :heavy_check_mark:                                                         | Each entity of the Box's model and its record count, in the model's order. |
| `nextCursor`                                                               | *string*                                                                   | :heavy_check_mark:                                                         | Cursor for the next page, or null.                                         |