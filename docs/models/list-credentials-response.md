# ListCredentialsResponse

## Example Usage

```typescript
import { ListCredentialsResponse } from "@continuous-labs/sdk/models";

let value: ListCredentialsResponse = {
  credentials: [
    {
      baseUrl: "https://sandy-scrap.biz/",
      createdAt: new Date("2024-04-22T10:12:27.857Z"),
      header: "<value>",
      id: "<id>",
      login: {
        signedInAt: null,
        url: "https://elastic-annual.info/",
      },
      name: "<value>",
      oauth: {
        algorithm: "<value>",
        authMethod: "client_secret",
        clientId: "<id>",
        grantType: "refresh_token",
        keyId: "<id>",
        scope: "<value>",
        tokenUrl: "https://amused-ostrich.com/",
      },
    },
  ],
  nextCursor: "<value>",
};
```

## Fields

| Field                                           | Type                                            | Required                                        | Description                                     |
| ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- |
| `credentials`                                   | [models.Credential](../models/credential.md)[]  | :heavy_check_mark:                              | Credential metadata in this page, newest first. |
| `nextCursor`                                    | *string*                                        | :heavy_check_mark:                              | Cursor for the next page, or null.              |