# Reference

What the Snapshot was built from: live_app, the vendor's live web app through a login, or screenshots, those in its documents, of an app with no website.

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