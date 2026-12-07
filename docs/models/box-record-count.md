# BoxRecordCount

## Example Usage

```typescript
import { BoxRecordCount } from "@continuous-labs/sdk/models";

let value: BoxRecordCount = {
  entity: "<value>",
  recordCount: 886117,
};
```

## Fields

| Field                                          | Type                                           | Required                                       | Description                                    |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| `entity`                                       | *string*                                       | :heavy_check_mark:                             | Name of an entity of the Box's model.          |
| `recordCount`                                  | *number*                                       | :heavy_check_mark:                             | Number of records of the entity the Box holds. |