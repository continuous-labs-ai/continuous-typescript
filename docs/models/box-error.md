# BoxError

## Example Usage

```typescript
import { BoxError } from "@continuous-labs/sdk/models";

let value: BoxError = {
  code: "<value>",
  detail: "<value>",
};
```

## Fields

| Field                                                                                                                      | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `code`                                                                                                                     | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | Stable error code, such as box_start_failed when its runtime did not start and box_runtime_lost when its runtime was lost. |
| `detail`                                                                                                                   | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | Safe human-readable error detail.                                                                                          |