# BoxBuild

## Example Usage

```typescript
import { BoxBuild } from "@continuous-labs/sdk/models";

let value: BoxBuild = {
  apiBoxSnapshotId: "<id>",
  createdAt: new Date("2025-04-30T13:20:35.281Z"),
  credentialIds: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  error: null,
  id: "<id>",
  instructions: "<value>",
  lastActivityAt: new Date("2026-10-17T07:41:00.754Z"),
  name: "<value>",
  parentSnapshotId: "<id>",
  phase: "research",
  progress: {
    agentState: "<value>",
    hiddenLimitations: 672797,
    lastSubmission: "<value>",
    lastTool: "<value>",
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
    model: "claude-opus-5-5",
    qa: false,
    stage: "<value>",
    submissions: 790928,
    toolCalls: 864292,
    waitedSeconds: 994261,
    warnings: [],
  },
  reference: "screenshots",
  research: {
    bytes: 394725,
    pages: 56980,
    status: "complete",
  },
  snapshotId: "<id>",
  sourceUrl: "https://well-groomed-obligation.name",
  specKind: "recorded",
  status: "canceled",
  waiting: {
    credentialIds: [],
    deadline: new Date("2025-08-16T05:44:00.155Z"),
    detail: "<value>",
    type: "live_credentials",
  },
  waitingUntil: new Date("2026-12-27T00:20:18.388Z"),
};
```

## Fields

| Field                                                                                                                                                              | Type                                                                                                                                                               | Required                                                                                                                                                           | Description                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `apiBoxSnapshotId`                                                                                                                                                 | *string*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | For a Web or MCP Box build, the API Box Snapshot it builds on; null otherwise.                                                                                     |
| `createdAt`                                                                                                                                                        | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                      | :heavy_check_mark:                                                                                                                                                 | Build creation time.                                                                                                                                               |
| `credentialIds`                                                                                                                                                    | *string*[]                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                 | The credentials the build uses.                                                                                                                                    |
| `error`                                                                                                                                                            | [models.BuildError](../models/build-error.md)                                                                                                                      | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |
| `id`                                                                                                                                                               | *string*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | Build ID.                                                                                                                                                          |
| `instructions`                                                                                                                                                     | *string*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | The builder's instructions, or null when none were given.                                                                                                          |
| `lastActivityAt`                                                                                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                      | :heavy_check_mark:                                                                                                                                                 | When the builder was last seen acting, or null. It tells a slow build from a stuck one.                                                                            |
| `name`                                                                                                                                                             | *string*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | Name of the Snapshot the build makes.                                                                                                                              |
| `parentSnapshotId`                                                                                                                                                 | *string*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | The Snapshot the build started from, or null for a build from a specification alone or once that Snapshot is deleted.                                              |
| `phase`                                                                                                                                                            | [models.Phase](../models/phase.md)                                                                                                                                 | :heavy_check_mark:                                                                                                                                                 | What the build is doing, for display only, or null. The values can change.                                                                                         |
| `progress`                                                                                                                                                         | [models.BoxBuildProgress](../models/box-build-progress.md)                                                                                                         | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |
| `reference`                                                                                                                                                        | [models.BoxBuildReference](../models/box-build-reference.md)                                                                                                       | :heavy_check_mark:                                                                                                                                                 | For a Web Box build, what it builds from; null otherwise.                                                                                                          |
| `research`                                                                                                                                                         | [models.BuildResearch](../models/build-research.md)                                                                                                                | :heavy_check_mark:                                                                                                                                                 | The build's research stage, or null for a build without one.                                                                                                       |
| `snapshotId`                                                                                                                                                       | *string*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | The Snapshot the build made, or null until it succeeds.                                                                                                            |
| `sourceUrl`                                                                                                                                                        | *string*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | For an MCP Box build, the source MCP server whose tools it serves; null otherwise, or when it calls none.                                                          |
| `specKind`                                                                                                                                                         | [models.BoxBuildSpecKind](../models/box-build-spec-kind.md)                                                                                                        | :heavy_check_mark:                                                                                                                                                 | The specification the build reads, or null until it has read one: recorded for a Web Box build on no API Box Snapshot.                                             |
| `status`                                                                                                                                                           | [models.BoxBuildStatus](../models/box-build-status.md)                                                                                                             | :heavy_check_mark:                                                                                                                                                 | pending until the build starts; running while it builds; waiting while it waits for the requester, as waiting describes; succeeded, failed and canceled are final. |
| `waiting`                                                                                                                                                          | [models.BuildWaiting](../models/build-waiting.md)                                                                                                                  | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |
| `waitingUntil`                                                                                                                                                     | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                      | :heavy_check_mark:                                                                                                                                                 | When a usage limit the builder waits out resets, or null. The build stays running and needs nothing from the requester.                                            |