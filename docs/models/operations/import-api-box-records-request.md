# ImportApiBoxRecordsRequest

## Example Usage

```typescript
import { ImportApiBoxRecordsRequest } from "@continuous-labs/sdk/models/operations";

let value: ImportApiBoxRecordsRequest = {
  id: "<id>",
  body: {
    entities: {
      "key": [],
      "key1": [],
      "key2": [
        {
          "key": "<value>",
        },
        {},
      ],
    },
  },
};
```

## Fields

| Field                                                                                                                                                                                                                                                    | Type                                                                                                                                                                                                                                                     | Required                                                                                                                                                                                                                                                 | Description                                                                                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                                                                                                                                                     | *string*                                                                                                                                                                                                                                                 | :heavy_check_mark:                                                                                                                                                                                                                                       | Box ID.                                                                                                                                                                                                                                                  |
| `idempotencyKey`                                                                                                                                                                                                                                         | *string*                                                                                                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                                                                                                       | Optional key for retrying this import safely. A retry with the same key and request returns what the first import wrote without importing again, and waits for it while it runs. The same key with a different request returns 409 idempotency_conflict. |
| `body`                                                                                                                                                                                                                                                   | [models.ImportBoxRecordsRequest](../../models/import-box-records-request.md)                                                                                                                                                                             | :heavy_check_mark:                                                                                                                                                                                                                                       | N/A                                                                                                                                                                                                                                                      |