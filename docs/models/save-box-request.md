# SaveBoxRequest

## Example Usage

```typescript
import { SaveBoxRequest } from "@continuous-labs/sdk/models";

let value: SaveBoxRequest = {};
```

## Fields

| Field                                                                                                                                        | Type                                                                                                                                         | Required                                                                                                                                     | Description                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata`                                                                                                                                   | Record<string, *string*>                                                                                                                     | :heavy_minus_sign:                                                                                                                           | String keys and values for the Snapshot: up to 50 keys of up to 40 characters, each with a value of up to 500 characters, and 16 KiB in all. |
| `name`                                                                                                                                       | *string*                                                                                                                                     | :heavy_minus_sign:                                                                                                                           | Name for the Snapshot. Omission generates a name.                                                                                            |