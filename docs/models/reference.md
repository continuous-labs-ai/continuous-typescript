# Reference

What the Snapshot was built from: live_app, the vendor's live web app through a login, or screenshots, those in its documents, of an app with no website. Set by the routes and the events stream of one Snapshot; null in lists and workspace events.

## Example Usage

```typescript
import { Reference } from "@continuous-labs/sdk/models";

let value: Reference = "screenshots";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"live_app" | "screenshots" | Unrecognized<string>
```