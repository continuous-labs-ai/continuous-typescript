# ListApiboxSnapshotsResponse

## Example Usage

```typescript
import { ListApiboxSnapshotsResponse } from "@continuous-labs/sdk/models/operations";

let value: ListApiboxSnapshotsResponse = {
  result: {
    nextCursor: null,
    snapshots: [
      {
        actors: [],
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
        createdAt: new Date("2024-04-24T23:45:13.211Z"),
        credentialIds: [
          "<value 1>",
        ],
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
        filter: [],
        hiddenLimitations: 978994,
        id: "<id>",
        instructions: "<value>",
        limitations: [],
        metadata: "<value>",
        name: "<value>",
        parentId: "<id>",
        research: null,
        source: "build",
        sourceBoxId: "<id>",
        sourceSnapshotId: "<id>",
        specKind: "wsdl",
        status: "failed",
      },
    ],
  },
};
```

## Fields

| Field                                                                                 | Type                                                                                  | Required                                                                              | Description                                                                           |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `result`                                                                              | [models.ListAPIBoxSnapshotsResponse](../../models/list-api-box-snapshots-response.md) | :heavy_check_mark:                                                                    | N/A                                                                                   |