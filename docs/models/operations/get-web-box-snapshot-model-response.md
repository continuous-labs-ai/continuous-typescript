# GetWebBoxSnapshotModelResponse

## Example Usage

```typescript
import { GetWebBoxSnapshotModelResponse } from "@continuous-labs/sdk/models/operations";

let value: GetWebBoxSnapshotModelResponse = {
  headers: {
    "key": [
      "<value 1>",
      "<value 2>",
    ],
    "key1": [
      "<value 1>",
      "<value 2>",
    ],
    "key2": [],
  },
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `headers`                                                     | Record<string, *string*[]>                                    | :heavy_check_mark:                                            | N/A                                                           |
| `result`                                                      | [models.BoxSnapshotModel](../../models/box-snapshot-model.md) | :heavy_minus_sign:                                            | N/A                                                           |