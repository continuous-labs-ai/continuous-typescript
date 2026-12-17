# BoxRecordsPage

## Example Usage

```typescript
import { BoxRecordsPage } from "@continuous-labs/sdk/models";

let value: BoxRecordsPage = {
  data: [
    {},
  ],
  nextCursor: "<value>",
};
```

## Fields

| Field                               | Type                                | Required                            | Description                         |
| ----------------------------------- | ----------------------------------- | ----------------------------------- | ----------------------------------- |
| `data`                              | Record<string, *any*>[]             | :heavy_check_mark:                  | Records in this page, in key order. |
| `nextCursor`                        | *string*                            | :heavy_check_mark:                  | Cursor for the next page, or null.  |