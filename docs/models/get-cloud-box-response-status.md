# GetCloudBoxResponseStatus

Current status. starting until the Cloud Box first runs. running serves requests. stopping means its state is being saved, and requests are refused; stopped means its state is saved, and it does not count toward the workspace's limit of running Cloud Boxes until you start it.

## Example Usage

```typescript
import { GetCloudBoxResponseStatus } from "@continuous-labs/sdk/models";

let value: GetCloudBoxResponseStatus = "stopped";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"starting" | "running" | "stopping" | "stopped" | Unrecognized<string>
```