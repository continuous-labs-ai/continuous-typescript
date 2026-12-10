# Mode

merge, the default, writes each record in place of the record of its key and keeps the others; replace first removes every record of each entity the import names. An import that would remove the record of the Box's default actor is refused, unless it includes that record.

## Example Usage

```typescript
import { Mode } from "@continuous-labs/sdk/models";

let value: Mode = "replace";
```

## Values

```typescript
"merge" | "replace"
```