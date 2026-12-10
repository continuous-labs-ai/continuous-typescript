# RecordIssue

## Example Usage

```typescript
import { RecordIssue } from "@continuous-labs/sdk/models";

let value: RecordIssue = {
  message: "<value>",
  pointer: "<value>",
};
```

## Fields

| Field                                                                                   | Type                                                                                    | Required                                                                                | Description                                                                             |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `message`                                                                               | *string*                                                                                | :heavy_check_mark:                                                                      | Why the part is refused.                                                                |
| `pointer`                                                                               | *string*                                                                                | :heavy_check_mark:                                                                      | JSON pointer to the refused part of the request, such as /entities/messages/12/channel. |