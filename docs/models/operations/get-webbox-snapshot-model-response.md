# GetWebboxSnapshotModelResponse

## Example Usage

```typescript
import { GetWebboxSnapshotModelResponse } from "@continuous-labs/sdk/models/operations";

let value: GetWebboxSnapshotModelResponse = {
  headers: {
    "key": [
      "<value 1>",
      "<value 2>",
    ],
    "key1": [
      "<value 1>",
    ],
    "key2": [
      "<value 1>",
      "<value 2>",
    ],
  },
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `headers`                                                     | Record<string, *string*[]>                                    | :heavy_check_mark:                                            | N/A                                                           |
| `result`                                                      | [models.BoxSnapshotModel](../../models/box-snapshot-model.md) | :heavy_minus_sign:                                            | N/A                                                           |