# BuildError

## Example Usage

```typescript
import { BuildError } from "@continuous-labs/sdk/models";

let value: BuildError = {
  code: "live_credential_rejected",
  detail: "<value>",
  validation: {
    issues: [],
  },
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code`                                                                                                                                               | [models.BuildErrorCode](../models/build-error-code.md)                                                                                               | :heavy_check_mark:                                                                                                                                   | Stable failure code. live_credential_rejected and live_rate_limited are builds that waited for their live system and were not resumed within 7 days. |
| `detail`                                                                                                                                             | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | Safe human-readable error detail.                                                                                                                    |
| `validation`                                                                                                                                         | [models.SpecificationValidation](../models/specification-validation.md)                                                                              | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |