# ListWebBoxSnapshotsResponse

## Example Usage

```typescript
import { ListWebBoxSnapshotsResponse } from "@continuous-labs/sdk/models";

let value: ListWebBoxSnapshotsResponse = {
  data: [
    {
      actors: [
        {
          default: true,
          entity: "<value>",
          id: "<id>",
          name: "<value>",
          role: "<value>",
        },
      ],
      apiBoxSnapshotId: "<id>",
      buildId: "<id>",
      composition: {
        entities: 158126,
        operations: 241870,
        sample: true,
      },
      createdAt: new Date("2026-09-08T09:23:30.240Z"),
      credentialIds: [
        "<value 1>",
        "<value 2>",
        "<value 3>",
      ],
      hiddenLimitations: 677287,
      id: "<id>",
      instructions: "<value>",
      limitations: [
        {
          location: "<value>",
          message: "<value>",
          operations: [
            "<value 1>",
          ],
          reviewed: true,
        },
      ],
      metadata: {},
      name: "<value>",
      parentSnapshotId: "<id>",
      reference: "screenshots",
      source: "box",
      sourceBoxId: "<id>",
      sourceSnapshotId: "<id>",
      specKind: null,
      status: "ready",
      warnings: [
        {
          code: "spec.operation_unservable",
          location: "<value>",
          message: "<value>",
          operations: [
            "<value 1>",
          ],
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
| `data`                                                   | [models.WebBoxSnapshot](../models/web-box-snapshot.md)[] | :heavy_check_mark:                                       | Snapshots in this page.                                  |
| `nextCursor`                                             | *string*                                                 | :heavy_check_mark:                                       | Cursor for the next page, or null.                       |