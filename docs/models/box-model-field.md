# BoxModelField

## Example Usage

```typescript
import { BoxModelField } from "@continuous-labs/sdk/models";

let value: BoxModelField = {
  name: "<value>",
  nullable: true,
  repeated: false,
  type: "<value>",
};
```

## Fields

| Field                                                                                                                        | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                                       | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | Field name.                                                                                                                  |
| `nullable`                                                                                                                   | *boolean*                                                                                                                    | :heavy_check_mark:                                                                                                           | Whether the value may be null.                                                                                               |
| `repeated`                                                                                                                   | *boolean*                                                                                                                    | :heavy_check_mark:                                                                                                           | Whether the value is a list of the type.                                                                                     |
| `type`                                                                                                                       | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | The field's type as the service's contract names it, or the kind of value the Box stores for a Box built without a contract. |