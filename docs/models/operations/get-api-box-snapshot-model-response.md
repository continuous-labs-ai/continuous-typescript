# GetApiBoxSnapshotModelResponse

## Example Usage

```typescript
import { GetApiBoxSnapshotModelResponse } from "@continuous-labs/sdk/models/operations";

let value: GetApiBoxSnapshotModelResponse = {
  headers: {
    "key": [
      "<value 1>",
      "<value 2>",
      "<value 3>",
    ],
    "key1": [
      "<value 1>",
    ],
  },
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `headers`                                                     | Record<string, *string*[]>                                    | :heavy_check_mark:                                            | N/A                                                           |
| `result`                                                      | [models.BoxSnapshotModel](../../models/box-snapshot-model.md) | :heavy_minus_sign:                                            | N/A                                                           |