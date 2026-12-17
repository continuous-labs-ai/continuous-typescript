# WebBoxConnection

## Example Usage

```typescript
import { WebBoxConnection } from "@continuous-labs/sdk/models";

let value: WebBoxConnection = {
  type: "browser",
  url: "https://scary-academics.net/",
};
```

## Fields

| Field                                                               | Type                                                                | Required                                                            | Description                                                         |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `type`                                                              | [models.WebBoxConnectionType](../models/web-box-connection-type.md) | :heavy_check_mark:                                                  | How a client connects: with a browser.                              |
| `url`                                                               | *string*                                                            | :heavy_check_mark:                                                  | URL that opens the Web Box's app, at a host of its own.             |