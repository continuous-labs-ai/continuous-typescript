# BoxRecordsImport

## Example Usage

```typescript
import { BoxRecordsImport } from "@continuous-labs/sdk/models";

let value: BoxRecordsImport = {
  imported: [
    {
      entity: "<value>",
      recordCount: 591963,
    },
  ],
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `imported`                                                         | [models.BoxRecordCount](../models/box-record-count.md)[]           | :heavy_check_mark:                                                 | Each entity the import named and how many of its records it wrote. |