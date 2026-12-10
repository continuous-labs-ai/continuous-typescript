# ListCloudBoxPublicAddressesResponse

## Example Usage

```typescript
import { ListCloudBoxPublicAddressesResponse } from "@continuous-labs/sdk/models";

let value: ListCloudBoxPublicAddressesResponse = {
  publicAddresses: [],
};
```

## Fields

| Field                                                                                                                  | Type                                                                                                                   | Required                                                                                                               | Description                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `publicAddresses`                                                                                                      | [models.CloudBoxPublicAddress](../models/cloud-box-public-address.md)[]                                                | :heavy_check_mark:                                                                                                     | The Cloud Box's internet-facing resources' addresses, sorted by route. Empty where the API serves no public addresses. |