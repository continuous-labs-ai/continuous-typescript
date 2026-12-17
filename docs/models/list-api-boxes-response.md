# ListAPIBoxesResponse

## Example Usage

```typescript
import { ListAPIBoxesResponse } from "@continuous-labs/sdk/models";

let value: ListAPIBoxesResponse = {
  data: [
    {
      connection: {
        endpoint: "https://worthy-impostor.biz",
        privateEndpoint: "<value>",
        token: "<value>",
        type: "http",
      },
      createdAt: new Date("2026-03-23T12:05:34.390Z"),
      deletedAt: new Date("2024-07-09T10:10:11.874Z"),
      error: {
        code: "<value>",
        detail: "<value>",
      },
      id: "<id>",
      includeSampleData: false,
      lastActiveAt: new Date("2026-12-05T09:12:41.985Z"),
      metadata: {
        "key": "<value>",
        "key1": "<value>",
        "key2": "<value>",
      },
      name: "<value>",
      snapshotId: "<id>",
      status: "starting",
      statusChangedAt: new Date("2024-07-02T23:54:03.495Z"),
    },
  ],
  nextCursor: "<value>",
};
```

## Fields

| Field                                   | Type                                    | Required                                | Description                             |
| --------------------------------------- | --------------------------------------- | --------------------------------------- | --------------------------------------- |
| `data`                                  | [models.APIBox](../models/api-box.md)[] | :heavy_check_mark:                      | API Boxes in this page.                 |
| `nextCursor`                            | *string*                                | :heavy_check_mark:                      | Cursor for the next page, or null.      |