# CreateCloudBoxRequest

## Example Usage

```typescript
import { CreateCloudBoxRequest } from "@continuous-labs/sdk/models";

let value: CreateCloudBoxRequest = {
  snapshotId: "<id>",
};
```

## Fields

| Field                                                                                                                               | Type                                                                                                                                | Required                                                                                                                            | Description                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `metadata`                                                                                                                          | Record<string, *string*>                                                                                                            | :heavy_minus_sign:                                                                                                                  | Customer metadata. A string to string map: up to 50 keys, keys up to 40 characters, values up to 500 characters, and 16 KiB in all. |
| `name`                                                                                                                              | *string*                                                                                                                            | :heavy_minus_sign:                                                                                                                  | Name for the Cloud Box. Omission generates a name.                                                                                  |
| `snapshotId`                                                                                                                        | *string*                                                                                                                            | :heavy_check_mark:                                                                                                                  | A ready Cloud Box Snapshot of the workspace or the catalog.                                                                         |