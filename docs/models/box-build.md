# BoxBuild

## Example Usage

```typescript
import { BoxBuild } from "@continuous-labs/sdk/models";

let value: BoxBuild = {
  createdAt: new Date("2024-07-12T17:18:35.976Z"),
  credentialIds: [
    "<value 1>",
  ],
  error: {
    code: "specification_invalid",
    detail: "<value>",
    validation: {
      issues: [],
    },
  },
  id: "<id>",
  lastActivityAt: new Date("2026-06-21T20:43:33.203Z"),
  name: "<value>",
  parentSnapshotId: "<id>",
  phase: "qa",
  research: {
    bytes: 608648,
    pages: 142489,
    status: "failed",
  },
  snapshotId: "<id>",
  status: "waiting",
  waiting: {
    credentialIds: [
      "<value 1>",
      "<value 2>",
    ],
    deadline: new Date("2026-01-08T09:37:08.520Z"),
    detail: "<value>",
    type: "live_credentials",
  },
  waitingUntil: new Date("2025-12-27T11:24:52.779Z"),
};
```

## Fields

| Field                                                                                                                                                              | Type                                                                                                                                                               | Required                                                                                                                                                           | Description                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `createdAt`                                                                                                                                                        | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                      | :heavy_check_mark:                                                                                                                                                 | Build creation time.                                                                                                                                               |
| `credentialIds`                                                                                                                                                    | *string*[]                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                 | The credentials the build uses.                                                                                                                                    |
| `error`                                                                                                                                                            | [models.BuildError](../models/build-error.md)                                                                                                                      | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |
| `id`                                                                                                                                                               | *string*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | Build ID.                                                                                                                                                          |
| `lastActivityAt`                                                                                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                      | :heavy_check_mark:                                                                                                                                                 | When the builder was last seen acting, or null. It tells a slow build from a stuck one.                                                                            |
| `name`                                                                                                                                                             | *string*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | Name of the Snapshot the build makes.                                                                                                                              |
| `parentSnapshotId`                                                                                                                                                 | *string*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | The Snapshot the build started from, or null for a build from a specification alone or once that Snapshot is deleted.                                              |
| `phase`                                                                                                                                                            | [models.Phase](../models/phase.md)                                                                                                                                 | :heavy_check_mark:                                                                                                                                                 | What the build is doing, for display only, or null. The values can change.                                                                                         |
| `research`                                                                                                                                                         | [models.BuildResearch](../models/build-research.md)                                                                                                                | :heavy_check_mark:                                                                                                                                                 | The build's research stage, or null for a build without one.                                                                                                       |
| `snapshotId`                                                                                                                                                       | *string*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | The Snapshot the build made, or null until it succeeds.                                                                                                            |
| `status`                                                                                                                                                           | [models.BoxBuildStatus](../models/box-build-status.md)                                                                                                             | :heavy_check_mark:                                                                                                                                                 | pending until the build starts; running while it builds; waiting while it waits for the requester, as waiting describes; succeeded, failed and canceled are final. |
| `waiting`                                                                                                                                                          | [models.BuildWaiting](../models/build-waiting.md)                                                                                                                  | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |
| `waitingUntil`                                                                                                                                                     | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                      | :heavy_check_mark:                                                                                                                                                 | When a usage limit the builder waits out resets, or null. The build stays running and needs nothing from the requester.                                            |