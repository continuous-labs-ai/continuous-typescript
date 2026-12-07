# GetApiboxSnapshotModelRequest

## Example Usage

```typescript
import { GetApiboxSnapshotModelRequest } from "@continuous-labs/sdk/models/operations";

let value: GetApiboxSnapshotModelRequest = {
  id: "<id>",
};
```

## Fields

| Field                                                                                 | Type                                                                                  | Required                                                                              | Description                                                                           |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `id`                                                                                  | *string*                                                                              | :heavy_check_mark:                                                                    | Snapshot ID.                                                                          |
| `ifNoneMatch`                                                                         | *string*                                                                              | :heavy_minus_sign:                                                                    | ETags of copies the client holds. When one matches, the response is 304 with no body. |