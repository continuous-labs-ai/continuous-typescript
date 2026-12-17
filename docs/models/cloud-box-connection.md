# CloudBoxConnection

## Example Usage

```typescript
import { CloudBoxConnection } from "@continuous-labs/sdk/models";

let value: CloudBoxConnection = {
  consoleUrl: "https://frail-freckle.net",
  env: {},
  type: "aws",
};
```

## Fields

| Field                                                                                       | Type                                                                                        | Required                                                                                    | Description                                                                                 |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `consoleUrl`                                                                                | *string*                                                                                    | :heavy_check_mark:                                                                          | Opens the Cloud Box's web console in a browser.                                             |
| `env`                                                                                       | Record<string, *string*>                                                                    | :heavy_check_mark:                                                                          | Environment variables ready to export: the endpoint, region and the Cloud Box's credential. |
| `type`                                                                                      | [models.CloudBoxConnectionType](../models/cloud-box-connection-type.md)                     | :heavy_check_mark:                                                                          | How a client connects: with an AWS SDK or CLI.                                              |