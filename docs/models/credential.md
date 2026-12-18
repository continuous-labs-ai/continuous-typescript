# Credential

## Example Usage

```typescript
import { Credential } from "@continuous-labs/sdk/models";

let value: Credential = {
  baseUrl: "https://dead-marten.com",
  createdAt: new Date("2026-11-29T05:07:47.155Z"),
  header: "<value>",
  id: "<id>",
  login: {
    signedInAt: new Date("2025-11-29T23:40:37.967Z"),
    url: "https://sociable-sport.net/",
  },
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
};
```

## Fields

| Field                                                                                                                                                  | Type                                                                                                                                                   | Required                                                                                                                                               | Description                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `baseUrl`                                                                                                                                              | *string*                                                                                                                                               | :heavy_check_mark:                                                                                                                                     | The https URL of the real system, or null for a login credential or one created without a URL. An API build can use only a credential with a base URL. |
| `createdAt`                                                                                                                                            | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                          | :heavy_check_mark:                                                                                                                                     | Credential creation time.                                                                                                                              |
| `header`                                                                                                                                               | *string*                                                                                                                                               | :heavy_check_mark:                                                                                                                                     | The HTTP header that carries the value, or null for a login credential.                                                                                |
| `id`                                                                                                                                                   | *string*                                                                                                                                               | :heavy_check_mark:                                                                                                                                     | Credential ID.                                                                                                                                         |
| `login`                                                                                                                                                | [models.CredentialLogin](../models/credential-login.md)                                                                                                | :heavy_check_mark:                                                                                                                                     | N/A                                                                                                                                                    |
| `name`                                                                                                                                                 | *string*                                                                                                                                               | :heavy_check_mark:                                                                                                                                     | Credential name. Names need not be unique.                                                                                                             |
| `oauth`                                                                                                                                                | [models.CredentialOAuth](../models/credential-o-auth.md)                                                                                               | :heavy_check_mark:                                                                                                                                     | N/A                                                                                                                                                    |