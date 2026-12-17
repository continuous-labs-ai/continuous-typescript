# ListWebBoxesResponse

## Example Usage

```typescript
import { ListWebBoxesResponse } from "@continuous-labs/sdk/models";

let value: ListWebBoxesResponse = {
  data: [],
  nextCursor: "<value>",
};
```

## Fields

| Field                                   | Type                                    | Required                                | Description                             |
| --------------------------------------- | --------------------------------------- | --------------------------------------- | --------------------------------------- |
| `data`                                  | [models.WebBox](../models/web-box.md)[] | :heavy_check_mark:                      | Web Boxes in this page.                 |
| `nextCursor`                            | *string*                                | :heavy_check_mark:                      | Cursor for the next page, or null.      |