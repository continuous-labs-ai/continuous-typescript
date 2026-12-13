# ImportApiboxFilesRequest

## Example Usage

```typescript
import { ImportApiboxFilesRequest } from "@continuous-labs/sdk/models/operations";

let value: ImportApiboxFilesRequest = {
  id: "<id>",
  body: {
    files: [],
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `id`                                                                     | *string*                                                                 | :heavy_check_mark:                                                       | Box ID.                                                                  |
| `body`                                                                   | [models.ImportBoxFilesRequest](../../models/import-box-files-request.md) | :heavy_check_mark:                                                       | N/A                                                                      |