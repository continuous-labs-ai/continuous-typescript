# APIError

## Example Usage

```typescript
import { APIError } from "@continuous-labs/sdk/models/errors";

// No examples available for this model
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `code`                                                                     | *string*                                                                   | :heavy_check_mark:                                                         | Stable machine-readable error code.                                        |
| `detail`                                                                   | *string*                                                                   | :heavy_check_mark:                                                         | Safe human-readable error detail.                                          |
| `records`                                                                  | [models.RecordsRefusal](../../models/records-refusal.md)                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `validation`                                                               | [models.SpecificationValidation](../../models/specification-validation.md) | :heavy_check_mark:                                                         | N/A                                                                        |