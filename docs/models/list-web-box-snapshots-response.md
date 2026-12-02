# ListWebBoxSnapshotsResponse

## Example Usage

```typescript
import { ListWebBoxSnapshotsResponse } from "@continuous-labs/sdk/models";

let value: ListWebBoxSnapshotsResponse = {
  nextCursor: "<value>",
  snapshots: [
    {
      actors: [],
      apiboxSnapshotId: "<id>",
      build: {
        agentState: "<value>",
        hiddenLimitations: 999940,
        lastActivityAt: new Date("2025-07-03T07:22:21.692Z"),
        lastSubmission: "<value>",
        lastTool: "<value>",
        limitations: [],
        model: "combined",
        phase: "<value>",
        reviewRound: 931544,
        reviewRounds: 190163,
        stage: "<value>",
        submissions: 170650,
        toolCalls: 992879,
        waitedSeconds: 468781,
        waiting: null,
        waitingUntil: new Date("2024-07-22T22:01:08.071Z"),
        warnings: [],
      },
      composition: {
        entities: 750125,
        operations: 394300,
        sample: false,
      },
      createdAt: new Date("2025-11-03T20:53:19.559Z"),
      credentialIds: [],
      error: {
        agentMessage: "<value>",
        code: "build_canceled",
        detail: "<value>",
        reason: "service_unavailable",
        userMessage: "<value>",
        validation: {
          issues: [],
        },
      },
      hiddenLimitations: 66547,
      id: "<id>",
      instructions: "<value>",
      limitations: [
        {
          location: "<value>",
          message: "<value>",
          operations: [
            "<value 1>",
            "<value 2>",
            "<value 3>",
          ],
          reviewed: false,
        },
      ],
      metadata: "<value>",
      name: "<value>",
      parentId: "<id>",
      reference: "screenshots",
      research: {
        bytes: 763228,
        pages: 871965,
        status: "running",
      },
      source: "build",
      sourceBoxId: "<id>",
      sourceSnapshotId: "<id>",
      specKind: "recorded",
      status: "canceled",
    },
  ],
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `nextCursor`                                             | *string*                                                 | :heavy_check_mark:                                       | Cursor for the next page, or null.                       |
| `snapshots`                                              | [models.WebBoxSnapshot](../models/web-box-snapshot.md)[] | :heavy_check_mark:                                       | Web Box Snapshots in this page.                          |