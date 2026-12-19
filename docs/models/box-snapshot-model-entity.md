# BoxSnapshotModelEntity

## Example Usage

```typescript
import { BoxSnapshotModelEntity } from "@continuous-labs/sdk/models";

let value: BoxSnapshotModelEntity = {
  description: null,
  fields: [
    {
      allowedValues: [],
      computed: false,
      description: "timely how inhibit yippee",
      format: "<value>",
      name: "<value>",
      nullable: null,
      repeated: true,
      type: "<value>",
    },
  ],
  injectable: true,
  key: [
    "<key 1>",
    "<key 2>",
    "<key 3>",
  ],
  name: "<value>",
};
```

## Fields

| Field                                                                                                                                                                               | Type                                                                                                                                                                                | Required                                                                                                                                                                            | Description                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `description`                                                                                                                                                                       | *string*                                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                                  | The first 500 characters of the entity's description: the service's contract's, or the build's where the contract states none. Null when neither states one.                        |
| `fields`                                                                                                                                                                            | [models.BoxSnapshotModelField](../models/box-snapshot-model-field.md)[]                                                                                                             | :heavy_check_mark:                                                                                                                                                                  | The fields of the entity's records, in the order its Boxes show them; by name for a Snapshot whose build did not record the order.                                                  |
| `injectable`                                                                                                                                                                        | *boolean*                                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                                  | Whether an import can write the entity's records: false where its build cannot write them back. Null for a Snapshot whose build did not record it; build on the Snapshot to add it. |
| `key`                                                                                                                                                                               | *string*[]                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                  | The fields whose values identify a record, in order.                                                                                                                                |
| `name`                                                                                                                                                                              | *string*                                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                                  | Entity name.                                                                                                                                                                        |