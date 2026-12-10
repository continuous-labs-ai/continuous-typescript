# CreateCloudBoxRequest

## Example Usage

```typescript
import { CreateCloudBoxRequest } from "@continuous-labs/sdk/models";

let value: CreateCloudBoxRequest = {
  metadata: {
    "run_id": "run_123",
  },
  name: "orders-stack",
  snapshotId: "bxs_01J8Z5X4K70000000000000009",
};
```

## Fields

| Field                                                                                                           | Type                                                                                                            | Required                                                                                                        | Description                                                                                                     |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `metadata`                                                                                                      | *any*                                                                                                           | :heavy_minus_sign:                                                                                              | Customer JSON metadata, up to 16 KiB and 64 nesting levels. Omission uses null.                                 |
| `name`                                                                                                          | *string*                                                                                                        | :heavy_minus_sign:                                                                                              | Cloud Box name. Omission generates a name.                                                                      |
| `snapshotId`                                                                                                    | *string*                                                                                                        | :heavy_check_mark:                                                                                              | ID of a ready Snapshot. A Cloud Box from a saved Snapshot keeps the account of the Cloud Box it was saved from. |