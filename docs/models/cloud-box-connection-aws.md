# CloudBoxConnectionAWS

## Example Usage

```typescript
import { CloudBoxConnectionAWS } from "@continuous-labs/sdk/models";

let value: CloudBoxConnectionAWS = {
  env: {
    "key": "<value>",
    "key1": "<value>",
    "key2": "<value>",
  },
  type: "aws",
};
```

## Fields

| Field                                  | Type                                   | Required                               | Description                            |
| -------------------------------------- | -------------------------------------- | -------------------------------------- | -------------------------------------- |
| `env`                                  | Record<string, *string*>               | :heavy_check_mark:                     | Environment variables ready to export. |
| `type`                                 | *"aws"*                                | :heavy_check_mark:                     | Cloud Box type.                        |