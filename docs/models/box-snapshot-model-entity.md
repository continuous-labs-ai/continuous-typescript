# BoxSnapshotModelEntity

## Example Usage

```typescript
import { BoxSnapshotModelEntity } from "@continuous-labs/sdk/models";

let value: BoxSnapshotModelEntity = {
  fields: [],
  key: [
    "<key 1>",
    "<key 2>",
  ],
  name: "<value>",
};
```

## Fields

| Field                                                                                                                                                          | Type                                                                                                                                                           | Required                                                                                                                                                       | Description                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `description`                                                                                                                                                  | *string*                                                                                                                                                       | :heavy_minus_sign:                                                                                                                                             | The first 500 characters of the entity's description: the service's contract's, or the build's where the contract states none. Absent when neither states one. |
| `fields`                                                                                                                                                       | [models.BoxSnapshotModelField](../models/box-snapshot-model-field.md)[]                                                                                        | :heavy_check_mark:                                                                                                                                             | The fields of the entity's records, in the order its Boxes show them; by name for a Snapshot whose build did not record the order.                             |
| `key`                                                                                                                                                          | *string*[]                                                                                                                                                     | :heavy_check_mark:                                                                                                                                             | The fields whose values identify a record, in order.                                                                                                           |
| `name`                                                                                                                                                         | *string*                                                                                                                                                       | :heavy_check_mark:                                                                                                                                             | Entity name.                                                                                                                                                   |