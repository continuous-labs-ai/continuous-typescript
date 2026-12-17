# ListWebBoxSnapshotsResponse

## Example Usage

```typescript
import { ListWebBoxSnapshotsResponse } from "@continuous-labs/sdk/models/operations";

let value: ListWebBoxSnapshotsResponse = {
  result: {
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
              "<value 2>",
            ],
            reviewed: true,
          },
        ],
        metadata: {
          "key": "<value>",
          "key1": "<value>",
          "key2": "<value>",
        },
        name: "<value>",
        parentSnapshotId: "<id>",
        reference: "screenshots",
        source: "catalog",
        sourceBoxId: null,
        sourceSnapshotId: "<id>",
        specKind: "wsdl",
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
  },
};
```

## Fields

| Field                                                                                 | Type                                                                                  | Required                                                                              | Description                                                                           |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `result`                                                                              | [models.ListWebBoxSnapshotsResponse](../../models/list-web-box-snapshots-response.md) | :heavy_check_mark:                                                                    | N/A                                                                                   |