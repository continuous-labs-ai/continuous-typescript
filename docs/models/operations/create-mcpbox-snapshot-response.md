# CreateMcpboxSnapshotResponse

## Example Usage

```typescript
import { CreateMcpboxSnapshotResponse } from "@continuous-labs/sdk/models/operations";

let value: CreateMcpboxSnapshotResponse = {
  headers: {
    "key": [
      "<value 1>",
      "<value 2>",
      "<value 3>",
    ],
    "key1": [],
  },
  result: {
    actors: [
      {
        default: false,
        entity: "<value>",
        id: "<id>",
        name: "<value>",
        role: "<value>",
      },
    ],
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
    createdAt: new Date("2026-10-11T03:39:21.722Z"),
    credentialIds: [
      "<value 1>",
      "<value 2>",
      "<value 3>",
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
    hiddenLimitations: 795918,
    id: "<id>",
    instructions: "<value>",
    limitations: [],
    metadata: "<value>",
    name: "<value>",
    parentId: "<id>",
    research: {
      bytes: 763228,
      pages: 871965,
      status: "running",
    },
    source: "box",
    sourceBoxId: "<id>",
    sourceSnapshotId: "<id>",
    sourceUrl: "https://reckless-mousse.net/",
    specKind: "openapi",
    status: "ready",
  },
};
```

## Fields

| Field                                                     | Type                                                      | Required                                                  | Description                                               |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| `headers`                                                 | Record<string, *string*[]>                                | :heavy_check_mark:                                        | N/A                                                       |
| `result`                                                  | [models.MCPBoxSnapshot](../../models/mcp-box-snapshot.md) | :heavy_check_mark:                                        | N/A                                                       |