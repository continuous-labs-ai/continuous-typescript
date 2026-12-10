# CreateCloudBoxResponse

## Example Usage

```typescript
import { CreateCloudBoxResponse } from "@continuous-labs/sdk/models";

let value: CreateCloudBoxResponse = {
  cloudbox: {
    consoleUrl: "https://neglected-schnitzel.net/",
    createdAt: new Date("2024-05-27T10:42:59.364Z"),
    deletedAt: new Date("2025-09-01T14:10:20.065Z"),
    error: {
      code: "box_quota_exceeded",
      detail: "<value>",
    },
    id: "<id>",
    lastActiveAt: new Date("2024-02-26T15:07:05.360Z"),
    metadata: "<value>",
    name: "<value>",
    snapshotId: "<id>",
    status: "running",
    statusChangedAt: new Date("2026-09-05T00:10:28.886Z"),
    type: "aws",
  },
};
```

## Fields

| Field                                     | Type                                      | Required                                  | Description                               |
| ----------------------------------------- | ----------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| `cloudbox`                                | [models.CloudBox](../models/cloud-box.md) | :heavy_check_mark:                        | N/A                                       |