# ListWebBoxBuildsResponse

## Example Usage

```typescript
import { ListWebBoxBuildsResponse } from "@continuous-labs/sdk/models/operations";

let value: ListWebBoxBuildsResponse = {
  result: {
    data: [
      {
        createdAt: new Date("2026-09-11T06:47:18.484Z"),
        credentialIds: [
          "<value 1>",
        ],
        error: null,
        id: "<id>",
        lastActivityAt: new Date("2024-07-03T07:30:58.325Z"),
        name: "<value>",
        parentSnapshotId: "<id>",
        phase: "build",
        research: {
          bytes: 608648,
          pages: 142489,
          status: "failed",
        },
        snapshotId: "<id>",
        status: "succeeded",
        waiting: {
          credentialIds: [
            "<value 1>",
            "<value 2>",
          ],
          deadline: new Date("2026-01-08T09:37:08.520Z"),
          detail: "<value>",
          type: "live_credentials",
        },
        waitingUntil: new Date("2024-10-13T11:29:13.527Z"),
      },
    ],
    nextCursor: "<value>",
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `result`                                                                 | [models.ListBoxBuildsResponse](../../models/list-box-builds-response.md) | :heavy_check_mark:                                                       | N/A                                                                      |