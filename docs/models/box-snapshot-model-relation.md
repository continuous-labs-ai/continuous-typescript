# BoxSnapshotModelRelation

## Example Usage

```typescript
import { BoxSnapshotModelRelation } from "@continuous-labs/sdk/models";

let value: BoxSnapshotModelRelation = {
  fromEntity: "<value>",
  fromField: "<value>",
  toEntity: "<value>",
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `fromEntity`                                                                                         | *string*                                                                                             | :heavy_check_mark:                                                                                   | The entity whose records refer to to_entity.                                                         |
| `fromField`                                                                                          | *string*                                                                                             | :heavy_check_mark:                                                                                   | The field whose value names a record of to_entity, or null when from_entity is a child of to_entity. |
| `toEntity`                                                                                           | *string*                                                                                             | :heavy_check_mark:                                                                                   | The entity referred to.                                                                              |