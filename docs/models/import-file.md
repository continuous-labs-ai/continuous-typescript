# ImportFile

## Example Usage

```typescript
import { ImportFile } from "@continuous-labs/sdk/models";

let value: ImportFile = {
  content: "<value>",
  sha256: "<value>",
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `content`                                                    | *string*                                                     | :heavy_check_mark:                                           | The file's bytes, base64 encoded.                            |
| `sha256`                                                     | *string*                                                     | :heavy_check_mark:                                           | The SHA-256 of the file's bytes, as 64 lowercase hex digits. |