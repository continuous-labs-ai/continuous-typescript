# ListMCPBoxSnapshotsResponse

## Example Usage

```typescript
import { ListMCPBoxSnapshotsResponse } from "@continuous-labs/sdk/models";

let value: ListMCPBoxSnapshotsResponse = {
  data: [
    {
      actors: [],
      apiBoxSnapshotId: "<id>",
      buildId: "<id>",
      composition: {
        entities: 158126,
        operations: 241870,
        sample: true,
      },
      createdAt: new Date("2024-10-01T22:20:19.607Z"),
      credentialIds: [
        "<value 1>",
        "<value 2>",
      ],
      hiddenLimitations: 793214,
      id: "<id>",
      instructions: "<value>",
      limitations: [
        {
          location: "<value>",
          message: "<value>",
          operations: [
            "<value 1>",
            "<value 2>",
          ],
          reviewed: true,
        },
      ],
      metadata: {
        "key": "<value>",
        "key1": "<value>",
      },
      name: "<value>",
      parentSnapshotId: "<id>",
      source: "build",
      sourceBoxId: "<id>",
      sourceSnapshotId: null,
      sourceUrl: "https://outgoing-hydrolyze.net/",
      specKind: "openapi",
      status: "ready",
      warnings: [
        {
          code: "spec.schema_limit",
          location: "<value>",
          message: "<value>",
          operations: [],
        },
      ],
    },
  ],
  nextCursor: "<value>",
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `data`                                                   | [models.MCPBoxSnapshot](../models/mcp-box-snapshot.md)[] | :heavy_check_mark:                                       | Snapshots in this page.                                  |
| `nextCursor`                                             | *string*                                                 | :heavy_check_mark:                                       | Cursor for the next page, or null.                       |