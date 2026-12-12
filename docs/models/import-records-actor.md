# ImportRecordsActor

## Example Usage

```typescript
import { ImportRecordsActor } from "@continuous-labs/sdk/models";

let value: ImportRecordsActor = {
  entity: "<value>",
  key: "<key>",
};
```

## Fields

| Field                                                                                                                                                                                 | Type                                                                                                                                                                                  | Required                                                                                                                                                                              | Description                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `entity`                                                                                                                                                                              | *string*                                                                                                                                                                              | :heavy_check_mark:                                                                                                                                                                    | The entity of the record, by its name in the model.                                                                                                                                   |
| `key`                                                                                                                                                                                 | *any*                                                                                                                                                                                 | :heavy_check_mark:                                                                                                                                                                    | The key of the record: the value of the entity's key field, or an object of its key fields. The import writes the record, or the Box already holds it, and it is one an actor can be. |