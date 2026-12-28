# APIError

Bad Request

## Example Usage

```typescript
import { APIError } from "@continuous-labs/sdk/models/errors";

// No examples available for this model
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `code`                                                                           | *string*                                                                         | :heavy_check_mark:                                                               | Stable machine-readable error code. It names the condition, not the kind of Box. |
| `detail`                                                                         | *string*                                                                         | :heavy_check_mark:                                                               | Human-readable error detail.                                                     |
| `records`                                                                        | [models.RecordsRefusal](../../models/records-refusal.md)                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `validation`                                                                     | [models.SpecificationValidation](../../models/specification-validation.md)       | :heavy_minus_sign:                                                               | N/A                                                                              |