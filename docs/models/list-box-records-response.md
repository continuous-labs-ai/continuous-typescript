# ListBoxRecordsResponse

## Example Usage

```typescript
import { ListBoxRecordsResponse } from "@continuous-labs/sdk/models";

let value: ListBoxRecordsResponse = {
  nextCursor: "<value>",
  records: [
    {
      "key": "<value>",
      "key1": "<value>",
    },
  ],
};
```

## Fields

| Field                               | Type                                | Required                            | Description                         |
| ----------------------------------- | ----------------------------------- | ----------------------------------- | ----------------------------------- |
| `nextCursor`                        | *string*                            | :heavy_check_mark:                  | Cursor for the next page, or null.  |
| `records`                           | Record<string, *any*>[]             | :heavy_check_mark:                  | Records in this page, in key order. |