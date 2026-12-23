# ListWebBoxBuildsResponse

## Example Usage

```typescript
import { ListWebBoxBuildsResponse } from "@continuous-labs/sdk/models/operations";

let value: ListWebBoxBuildsResponse = {
  result: {
    data: [
      {
        apiBoxSnapshotId: "<id>",
        createdAt: new Date("2025-04-15T22:01:55.586Z"),
        credentialIds: [],
        error: {
          code: "live_credential_rejected",
          detail: "<value>",
          validation: {
            issues: [],
          },
        },
        id: "<id>",
        instructions: "<value>",
        lastActivityAt: new Date("2025-10-29T01:52:45.582Z"),
        name: "<value>",
        parentSnapshotId: "<id>",
        phase: "repair",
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
          model: "claude-opus-5-6",
          qa: false,
          stage: "<value>",
          submissions: 790928,
          toolCalls: 864292,
          waitedSeconds: 994261,
          warnings: [],
        },
        reference: "live_app",
        research: {
          bytes: 394725,
          pages: 56980,
          status: "complete",
        },
        snapshotId: "<id>",
        sourceUrl: "https://glittering-reorganisation.com",
        specKind: "graphql",
        status: "failed",
        waiting: {
          credentialIds: [],
          deadline: new Date("2025-08-16T05:44:00.155Z"),
          detail: "<value>",
          type: "live_credentials",
        },
        waitingUntil: new Date("2025-08-23T02:35:53.705Z"),
      },
    ],
    nextCursor: null,
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `result`                                                                 | [models.ListBoxBuildsResponse](../../models/list-box-builds-response.md) | :heavy_check_mark:                                                       | N/A                                                                      |