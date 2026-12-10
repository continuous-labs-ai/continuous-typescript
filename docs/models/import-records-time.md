# ImportRecordsTime

## Example Usage

```typescript
import { ImportRecordsTime } from "@continuous-labs/sdk/models";

let value: ImportRecordsTime = {
  asOf: new Date("2024-12-16T17:25:26.194Z"),
};
```

## Fields

| Field                                                                                                                                               | Type                                                                                                                                                | Required                                                                                                                                            | Description                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `asOf`                                                                                                                                              | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                       | :heavy_check_mark:                                                                                                                                  | The time the dataset's times are relative to. Every field whose format is date-time, date or unix-time moves by the Box's current time minus as_of. |