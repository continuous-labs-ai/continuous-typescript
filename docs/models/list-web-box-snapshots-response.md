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
        qa: false,
        reviewRound: 190163,
        reviewRounds: 170650,
        stage: "<value>",
        submissions: 992879,
        toolCalls: 468781,
        waitedSeconds: 23888,
        waiting: {
          credentialIds: [],
          deadline: new Date("2024-06-11T02:34:42.777Z"),
          reason: "<value>",
          since: new Date("2026-12-17T12:44:55.990Z"),
          type: "time_limit",
          userMessage: "<value>",
        },
        waitingUntil: new Date("2025-10-05T06:09:26.950Z"),
        warnings: [
          {
            code: "spec.path_parameter_optional",
            location: "<value>",
            message: "<value>",
            operations: [],
          },
        ],
      },
      composition: {
        entities: 575503,
        operations: 627005,
        sample: false,
      },
      createdAt: new Date("2025-11-03T20:53:19.559Z"),
      credentialIds: [],
      error: {
        agentMessage: "<value>",
        code: "specification_validation_failed",
        detail: "<value>",
        reason: "canceled",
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