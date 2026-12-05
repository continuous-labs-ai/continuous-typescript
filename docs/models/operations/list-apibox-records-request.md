# ListApiboxRecordsRequest

## Example Usage

```typescript
import { ListApiboxRecordsRequest } from "@continuous-labs/sdk/models/operations";

let value: ListApiboxRecordsRequest = {
  id: "<id>",
  entity: "<value>",
};
```

## Fields

| Field                                                       | Type                                                        | Required                                                    | Description                                                 |
| ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| `id`                                                        | *string*                                                    | :heavy_check_mark:                                          | Box ID.                                                     |
| `entity`                                                    | *string*                                                    | :heavy_check_mark:                                          | Name of an entity of the Box's model.                       |
| `cursor`                                                    | *string*                                                    | :heavy_minus_sign:                                          | Opaque next_cursor value from a previous page.              |
| `limit`                                                     | *number*                                                    | :heavy_minus_sign:                                          | Page size. Values below 1 use 50. Values above 200 use 200. |