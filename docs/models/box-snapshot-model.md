# BoxSnapshotModel

## Example Usage

```typescript
import { BoxSnapshotModel } from "@continuous-labs/sdk/models";

let value: BoxSnapshotModel = {
  entities: [],
  relations: [],
};
```

## Fields

| Field                                                                                                                               | Type                                                                                                                                | Required                                                                                                                            | Description                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `entities`                                                                                                                          | [models.BoxSnapshotModelEntity](../models/box-snapshot-model-entity.md)[]                                                           | :heavy_check_mark:                                                                                                                  | The entities of the Snapshot's data, in the order its Boxes show them; by name for a Snapshot whose build did not record the order. |
| `relations`                                                                                                                         | [models.BoxModelRelation](../models/box-model-relation.md)[]                                                                        | :heavy_check_mark:                                                                                                                  | The relations between the entities.                                                                                                 |