# ListCloudBoxPublicAddressesResponse

## Example Usage

```typescript
import { ListCloudBoxPublicAddressesResponse } from "@continuous-labs/sdk/models";

let value: ListCloudBoxPublicAddressesResponse = {
  data: [],
  nextCursor: null,
};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `data`                                                                  | [models.CloudBoxPublicAddress](../models/cloud-box-public-address.md)[] | :heavy_check_mark:                                                      | Public addresses in this page.                                          |
| `nextCursor`                                                            | *string*                                                                | :heavy_check_mark:                                                      | Cursor for the next page, or null.                                      |