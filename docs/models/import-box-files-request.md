# ImportBoxFilesRequest

## Example Usage

```typescript
import { ImportBoxFilesRequest } from "@continuous-labs/sdk/models";

let value: ImportBoxFilesRequest = {
  files: [],
};
```

## Fields

| Field                                                   | Type                                                    | Required                                                | Description                                             |
| ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `files`                                                 | [models.ImportFile](../models/import-file.md)[]         | :heavy_check_mark:                                      | The files to store, each with the SHA-256 of its bytes. |