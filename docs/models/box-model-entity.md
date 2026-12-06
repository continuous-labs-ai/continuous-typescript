# BoxModelEntity

## Example Usage

```typescript
import { BoxModelEntity } from "@continuous-labs/sdk/models";

let value: BoxModelEntity = {
  fields: [],
  key: [
    "<key 1>",
  ],
  name: "<value>",
  recordCount: 763263,
};
```

## Fields

| Field                                                                                                                                                          | Type                                                                                                                                                           | Required                                                                                                                                                       | Description                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `description`                                                                                                                                                  | *string*                                                                                                                                                       | :heavy_minus_sign:                                                                                                                                             | The first 500 characters of the entity's description: the service's contract's, or the build's where the contract states none. Absent when neither states one. |
| `fields`                                                                                                                                                       | [models.BoxModelField](../models/box-model-field.md)[]                                                                                                         | :heavy_check_mark:                                                                                                                                             | The fields of the entity's records.                                                                                                                            |
| `key`                                                                                                                                                          | *string*[]                                                                                                                                                     | :heavy_check_mark:                                                                                                                                             | The fields whose values identify a record, in order; empty when the Box holds no records of the entity.                                                        |
| `name`                                                                                                                                                         | *string*                                                                                                                                                       | :heavy_check_mark:                                                                                                                                             | Entity name.                                                                                                                                                   |
| `recordCount`                                                                                                                                                  | *number*                                                                                                                                                       | :heavy_check_mark:                                                                                                                                             | Number of records of the entity the Box holds.                                                                                                                 |