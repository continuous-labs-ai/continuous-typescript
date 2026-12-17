# MCPBoxConnection

## Example Usage

```typescript
import { MCPBoxConnection } from "@continuous-labs/sdk/models";

let value: MCPBoxConnection = {
  endpoint: "https://unselfish-fowl.com",
  token: "<value>",
  type: "mcp",
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `endpoint`                                                                                           | *string*                                                                                             | :heavy_check_mark:                                                                                   | Base URL of the MCP Box. Send MCP Streamable HTTP requests to it followed by /mcp.                   |
| `token`                                                                                              | *string*                                                                                             | :heavy_check_mark:                                                                                   | The Box token. Send it in X-Continuous-Token on each request. It lasts until the MCP Box is deleted. |
| `type`                                                                                               | [models.MCPBoxConnectionType](../models/mcp-box-connection-type.md)                                  | :heavy_check_mark:                                                                                   | How a client connects: over MCP.                                                                     |