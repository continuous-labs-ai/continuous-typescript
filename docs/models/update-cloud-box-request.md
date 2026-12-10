# UpdateCloudBoxRequest

## Example Usage

```typescript
import { UpdateCloudBoxRequest } from "@continuous-labs/sdk/models";

let value: UpdateCloudBoxRequest = {};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `metadata`                                                                                   | *any*                                                                                        | :heavy_minus_sign:                                                                           | Replacement customer JSON metadata, up to 16 KiB and 64 nesting levels, or null to clear it. |
| `name`                                                                                       | *string*                                                                                     | :heavy_minus_sign:                                                                           | New Cloud Box name.                                                                          |