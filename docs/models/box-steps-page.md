# BoxStepsPage

## Example Usage

```typescript
import { BoxStepsPage } from "@continuous-labs/sdk/models";

let value: BoxStepsPage = {
  data: [],
  nextCursor: "<value>",
};
```

## Fields

| Field                                     | Type                                      | Required                                  | Description                               |
| ----------------------------------------- | ----------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| `data`                                    | [models.BoxStep](../models/box-step.md)[] | :heavy_check_mark:                        | Steps in this page, in step order.        |
| `nextCursor`                              | *string*                                  | :heavy_check_mark:                        | Cursor for the next page, or null.        |