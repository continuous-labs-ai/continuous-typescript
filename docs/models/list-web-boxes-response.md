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

| Field                                                  | Type                                                   | Required                                               | Description                                            |
| ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ |
| `data`                                                 | [models.WebBoxSummary](../models/web-box-summary.md)[] | :heavy_check_mark:                                     | Web Boxes in this page.                                |
| `nextCursor`                                           | *string*                                               | :heavy_check_mark:                                     | Cursor for the next page, or null.                     |