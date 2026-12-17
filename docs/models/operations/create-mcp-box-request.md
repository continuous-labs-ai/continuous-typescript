# CreateMcpBoxRequest

## Example Usage

```typescript
import { CreateMcpBoxRequest } from "@continuous-labs/sdk/models/operations";

let value: CreateMcpBoxRequest = {
  body: {
    apiBoxId: "<id>",
    snapshotId: "<id>",
  },
};
```

## Fields

| Field                                                                                                                                                                                 | Type                                                                                                                                                                                  | Required                                                                                                                                                                              | Description                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `idempotencyKey`                                                                                                                                                                      | *string*                                                                                                                                                                              | :heavy_minus_sign:                                                                                                                                                                    | Optional key for retrying this create safely. A retry with the same key and request returns the same MCP Box. The same key with a different request returns 409 idempotency_conflict. |
| `body`                                                                                                                                                                                | [models.CreateMCPBoxRequest](../../models/create-mcp-box-request.md)                                                                                                                  | :heavy_check_mark:                                                                                                                                                                    | N/A                                                                                                                                                                                   |