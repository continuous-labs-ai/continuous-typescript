# UpdateBoxSnapshotRequest

## Example Usage

```typescript
import { UpdateBoxSnapshotRequest } from "@continuous-labs/sdk/models";

let value: UpdateBoxSnapshotRequest = {};
```

## Fields

| Field                                                                                                                                                                | Type                                                                                                                                                                 | Required                                                                                                                                                             | Description                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata`                                                                                                                                                           | Record<string, *string*>                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                   | Replacement customer metadata, or null to clear it. A string to string map: up to 50 keys, keys up to 40 characters, values up to 500 characters, and 16 KiB in all. |
| `name`                                                                                                                                                               | *string*                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                   | New name.                                                                                                                                                            |