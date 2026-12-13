# GrantType

How the API gets each access token: client_credentials, or refresh_token, with the refresh token a person's consent gave.

## Example Usage

```typescript
import { GrantType } from "@continuous-labs/sdk/models";

let value: GrantType = "client_credentials";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"client_credentials" | "refresh_token" | Unrecognized<string>
```