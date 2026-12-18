# ListCredentialsResponse

## Example Usage

```typescript
import { ListCredentialsResponse } from "@continuous-labs/sdk/models/operations";

let value: ListCredentialsResponse = {
  result: {
    data: [
      {
        baseUrl: "https://sandy-scrap.biz/",
        createdAt: new Date("2024-04-22T10:12:27.857Z"),
        header: "<value>",
        id: "<id>",
        login: null,
        name: "<value>",
        oauth: {
          algorithm: "<value>",
          authMethod: "client_secret",
          clientId: "<id>",
          grantType: "client_credentials",
          keyId: "<id>",
          scope: "<value>",
          tokenUrl: "https://elegant-alliance.name",
        },
      },
    ],
    nextCursor: "<value>",
  },
};
```

## Fields

| Field                                                                       | Type                                                                        | Required                                                                    | Description                                                                 |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `result`                                                                    | [models.ListCredentialsResponse](../../models/list-credentials-response.md) | :heavy_check_mark:                                                          | N/A                                                                         |