# RecordsRefusal

## Example Usage

```typescript
import { RecordsRefusal } from "@continuous-labs/sdk/models";

let value: RecordsRefusal = {
  issues: [],
};
```

## Fields

| Field                                             | Type                                              | Required                                          | Description                                       |
| ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- |
| `issues`                                          | [models.RecordIssue](../models/record-issue.md)[] | :heavy_check_mark:                                | Each refused part of the request, at most 100.    |