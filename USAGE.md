<!-- Start SDK Example Usage [usage] -->
```typescript
import { Continuous } from "@continuous-labs/sdk";

const continuous = new Continuous({
  apiKey: process.env["CONTINUOUS_API_KEY"] ?? "",
});

async function run() {
  const result = await continuous.apiBoxBuilds.list({
    limit: 50,
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End SDK Example Usage [usage] -->