# BoxRecordCounts

## Example Usage

```typescript
import { BoxRecordCounts } from "@continuous-labs/sdk/models";

let value: BoxRecordCounts = {
  counts: [
    {
      entity: "<value>",
      recordCount: 611686,
    },
  ],
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `counts`                                                 | [models.BoxRecordCount](../models/box-record-count.md)[] | :heavy_check_mark:                                       | Each entity of the Box's model and its record count.     |