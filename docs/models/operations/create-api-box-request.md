# CreateApiBoxRequest

## Example Usage

```typescript
import { CreateApiBoxRequest } from "@continuous-labs/sdk/models/operations";

let value: CreateApiBoxRequest = {
  body: {
    snapshotId: "<id>",
  },
};
```

## Fields

| Field                                                                                                                                                                                 | Type                                                                                                                                                                                  | Required                                                                                                                                                                              | Description                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `idempotencyKey`                                                                                                                                                                      | *string*                                                                                                                                                                              | :heavy_minus_sign:                                                                                                                                                                    | Optional key for retrying this create safely. A retry with the same key and request returns the same API Box. The same key with a different request returns 409 idempotency_conflict. |
| `body`                                                                                                                                                                                | [models.CreateAPIBoxRequest](../../models/create-api-box-request.md)                                                                                                                  | :heavy_check_mark:                                                                                                                                                                    | N/A                                                                                                                                                                                   |