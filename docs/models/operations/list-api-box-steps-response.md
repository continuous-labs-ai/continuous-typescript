# ListApiBoxStepsResponse

## Example Usage

```typescript
import { ListApiBoxStepsResponse } from "@continuous-labs/sdk/models/operations";

let value: ListApiBoxStepsResponse = {
  result: {
    data: [
      {
        label: "<value>",
        step: 572375,
        time: new Date("2025-08-25T10:47:46.216Z"),
      },
    ],
    nextCursor: "<value>",
  },
};
```

## Fields

| Field                                                 | Type                                                  | Required                                              | Description                                           |
| ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| `result`                                              | [models.BoxStepsPage](../../models/box-steps-page.md) | :heavy_check_mark:                                    | N/A                                                   |