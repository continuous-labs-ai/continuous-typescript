# APIBoxConnection

## Example Usage

```typescript
import { APIBoxConnection } from "@continuous-labs/sdk/models";

let value: APIBoxConnection = {
  endpoint: "https://ambitious-eggplant.info/",
  privateEndpoint: "<value>",
  token: "<value>",
  type: "http",
};
```

## Fields

| Field                                                                                                                                         | Type                                                                                                                                          | Required                                                                                                                                      | Description                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `endpoint`                                                                                                                                    | *string*                                                                                                                                      | :heavy_check_mark:                                                                                                                            | Base URL of the API Box's API.                                                                                                                |
| `privateEndpoint`                                                                                                                             | *string*                                                                                                                                      | :heavy_check_mark:                                                                                                                            | Base URL of the private API that the web app calls, for an API Box that runs a web app. It takes the same token. Empty for any other API Box. |
| `token`                                                                                                                                       | *string*                                                                                                                                      | :heavy_check_mark:                                                                                                                            | The Box token. Send it in X-Continuous-Token on each request to either endpoint. It lasts until the API Box is deleted.                       |
| `type`                                                                                                                                        | [models.APIBoxConnectionType](../models/api-box-connection-type.md)                                                                           | :heavy_check_mark:                                                                                                                            | How a client connects: over HTTP.                                                                                                             |