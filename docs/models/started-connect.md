# StartedConnect

## Example Usage

```typescript
import { StartedConnect } from "@continuous-labs/sdk/models";

let value: StartedConnect = {
  deviceCode: "<value>",
  expiresIn: 642449,
  interval: 694657,
  userCode: "<value>",
  verificationUriComplete: "<value>",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `deviceCode`                                                                     | *string*                                                                         | :heavy_check_mark:                                                               | The secret to poll with. Do not show it.                                         |
| `expiresIn`                                                                      | *number*                                                                         | :heavy_check_mark:                                                               | Seconds until the request ends.                                                  |
| `interval`                                                                       | *number*                                                                         | :heavy_check_mark:                                                               | Seconds to wait between polls.                                                   |
| `userCode`                                                                       | *string*                                                                         | :heavy_check_mark:                                                               | The code to show the person, who compares it with the one in the Continuous app. |
| `verificationUriComplete`                                                        | *string*                                                                         | :heavy_check_mark:                                                               | The link where the person allows the request. It holds the user code.            |