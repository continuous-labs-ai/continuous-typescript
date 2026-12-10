# CloudBoxPublicAddress

## Example Usage

```typescript
import { CloudBoxPublicAddress } from "@continuous-labs/sdk/models";

let value: CloudBoxPublicAddress = {
  name: "<value>",
  route: "<value>",
  url: "https://radiant-outset.biz",
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `name`                                                                                             | *string*                                                                                           | :heavy_check_mark:                                                                                 | Name of the internet-facing resource, such as a load balancer's, as the address's host carries it. |
| `route`                                                                                            | *string*                                                                                           | :heavy_check_mark:                                                                                 | Name inside the Cloud Box the address reaches.                                                     |
| `url`                                                                                              | *string*                                                                                           | :heavy_check_mark:                                                                                 | Address anyone can call, as an internet-facing load balancer's.                                    |