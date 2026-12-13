# BoxFilesImport

## Example Usage

```typescript
import { BoxFilesImport } from "@continuous-labs/sdk/models";

let value: BoxFilesImport = {
  files: [],
};
```

## Fields

| Field                                                     | Type                                                      | Required                                                  | Description                                               |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| `files`                                                   | [models.BoxFile](../models/box-file.md)[]                 | :heavy_check_mark:                                        | Each file the import stored, in the order of the request. |