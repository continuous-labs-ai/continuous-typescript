# ConnectedAgent

## Example Usage

```typescript
import { ConnectedAgent } from "@continuous-labs/sdk/models";

let value: ConnectedAgent = {
  apiKey: "<value>",
  workspaceId: "<id>",
  workspaceName: "<value>",
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `apiKey`                                                                                   | *string*                                                                                   | :heavy_check_mark:                                                                         | The API key, returned once. It works until someone revokes it in the workspace's settings. |
| `workspaceId`                                                                              | *string*                                                                                   | :heavy_check_mark:                                                                         | ID of the workspace the key belongs to.                                                    |
| `workspaceName`                                                                            | *string*                                                                                   | :heavy_check_mark:                                                                         | Name of the workspace the key belongs to.                                                  |