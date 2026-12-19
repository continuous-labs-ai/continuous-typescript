# MCPBoxSnapshot

## Example Usage

```typescript
import { MCPBoxSnapshot } from "@continuous-labs/sdk/models";

let value: MCPBoxSnapshot = {
  actors: [
    {
      default: true,
      entity: "<value>",
      id: "<id>",
      name: "<value>",
      role: "<value>",
    },
  ],
  apiBoxSnapshotId: null,
  buildId: "<id>",
  composition: {
    entities: 158126,
    operations: 241870,
    sample: true,
  },
  createdAt: new Date("2024-11-05T07:43:33.651Z"),
  credentialIds: [
    "<value 1>",
  ],
  hiddenLimitations: 433,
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
  metadata: {
    "key": "<value>",
    "key1": "<value>",
    "key2": "<value>",
  },
  name: "<value>",
  parentSnapshotId: "<id>",
  source: "build",
  sourceBoxId: "<id>",
  sourceSnapshotId: "<id>",
  sourceUrl: "https://lean-minor.net",
  specKind: "graphql",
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
};
```

## Fields

| Field                                                                                                                                                                       | Type                                                                                                                                                                        | Required                                                                                                                                                                    | Description                                                                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actors`                                                                                                                                                                    | [models.Actor](../models/actor.md)[]                                                                                                                                        | :heavy_check_mark:                                                                                                                                                          | The callers a request to a Box started from the Snapshot can act as. Empty when its build names none, or in a list until the Snapshot's actors are first read.              |
| `apiBoxSnapshotId`                                                                                                                                                          | *string*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                          | The API Box Snapshot it was built against, whose API it calls.                                                                                                              |
| `buildId`                                                                                                                                                                   | *string*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                          | The build that made the Snapshot, or null for a Snapshot saved from a Box, cloned, published or in the catalog. Treat it as opaque.                                         |
| `composition`                                                                                                                                                               | [models.SnapshotComposition](../models/snapshot-composition.md)                                                                                                             | :heavy_check_mark:                                                                                                                                                          | What the Snapshot serves, or null when it records none.                                                                                                                     |
| `createdAt`                                                                                                                                                                 | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                               | :heavy_check_mark:                                                                                                                                                          | Snapshot creation time.                                                                                                                                                     |
| `credentialIds`                                                                                                                                                             | *string*[]                                                                                                                                                                  | :heavy_check_mark:                                                                                                                                                          | Workspace credentials its build used. Empty when none.                                                                                                                      |
| `hiddenLimitations`                                                                                                                                                         | *number*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                          | Limitations the Snapshot records beyond those listed in limitations.                                                                                                        |
| `id`                                                                                                                                                                        | *string*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                          | MCP Box Snapshot ID.                                                                                                                                                        |
| `instructions`                                                                                                                                                              | *string*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                          | The instructions its build followed. Null when none were given.                                                                                                             |
| `limitations`                                                                                                                                                               | [models.Limitation](../models/limitation.md)[]                                                                                                                              | :heavy_check_mark:                                                                                                                                                          | Behavior the Snapshot does not serve like the real system, most important first. Empty when none.                                                                           |
| `metadata`                                                                                                                                                                  | Record<string, *string*>                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                          | Customer metadata, empty when none.                                                                                                                                         |
| `name`                                                                                                                                                                      | *string*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                          | Snapshot name. The ID is its identity, and names need not be unique.                                                                                                        |
| `parentSnapshotId`                                                                                                                                                          | *string*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                          | The Snapshot its build started from, or null for any other Snapshot or once that Snapshot is deleted.                                                                       |
| `source`                                                                                                                                                                    | [models.MCPBoxSnapshotSource](../models/mcp-box-snapshot-source.md)                                                                                                         | :heavy_check_mark:                                                                                                                                                          | catalog for a Snapshot Continuous publishes, build for one a build made in the workspace, box for one saved from a Box. A clone keeps the source of the Snapshot it copies. |
| `sourceBoxId`                                                                                                                                                               | *string*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                          | The Box the Snapshot was saved from, or null.                                                                                                                               |
| `sourceSnapshotId`                                                                                                                                                          | *string*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                          | The Snapshot the Box it was saved from started from, or null for a Snapshot not saved from a Box, or once that Snapshot is deleted.                                         |
| `sourceUrl`                                                                                                                                                                 | *string*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                          | The source MCP server whose tools it serves. Null when its build called no live source.                                                                                     |
| `specKind`                                                                                                                                                                  | [models.MCPBoxSnapshotSpecKind](../models/mcp-box-snapshot-spec-kind.md)                                                                                                    | :heavy_check_mark:                                                                                                                                                          | The specification of the API Box Snapshot it was built against, or null when it records none.                                                                               |
| `status`                                                                                                                                                                    | [models.MCPBoxSnapshotStatus](../models/mcp-box-snapshot-status.md)                                                                                                         | :heavy_check_mark:                                                                                                                                                          | Always ready: Boxes can start from every Snapshot these paths return.                                                                                                       |
| `warnings`                                                                                                                                                                  | [models.SpecificationWarning](../models/specification-warning.md)[]                                                                                                         | :heavy_check_mark:                                                                                                                                                          | What its build found in the specification and how it handled it. Empty when none.                                                                                           |