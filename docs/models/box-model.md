# BoxModel

## Example Usage

```typescript
import { BoxModel } from "@continuous-labs/sdk/models";

let value: BoxModel = {
  entities: [
    {
      fields: [
        {
          name: "<value>",
          nullable: false,
          repeated: false,
          type: "<value>",
        },
      ],
      key: [],
      name: "<value>",
      recordCount: 836961,
    },
  ],
  relations: [],
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `entities`                                                   | [models.BoxModelEntity](../models/box-model-entity.md)[]     | :heavy_check_mark:                                           | The entities of the Box's data.                              |
| `relations`                                                  | [models.BoxModelRelation](../models/box-model-relation.md)[] | :heavy_check_mark:                                           | The relations between the entities.                          |