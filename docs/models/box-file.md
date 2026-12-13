# BoxFile

## Example Usage

```typescript
import { BoxFile } from "@continuous-labs/sdk/models";

let value: BoxFile = {
  ref: "<value>",
  size: 394432,
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `ref`                                                                                          | *string*                                                                                       | :heavy_check_mark:                                                                             | The file's reference, sha256: and the SHA-256 of its bytes, which a record's file field holds. |
| `size`                                                                                         | *number*                                                                                       | :heavy_check_mark:                                                                             | The file's size in bytes.                                                                      |