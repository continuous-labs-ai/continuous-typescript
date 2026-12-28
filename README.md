# @continuous-labs/sdk

TypeScript SDK for the Continuous API.

Speakeasy generates this SDK from the public Continuous API contract. The [API reference](https://docs.continuouslabs.ai/api-reference/overview) documents every operation. Report SDK and API problems in this repository.

<!-- Start Summary [summary] -->
## Summary

Continuous API: Start API Boxes, Web Boxes, MCP Boxes and Cloud Boxes from Snapshots. Authenticate with an API key sent as a Bearer token; only the operations that connect an agent need none.
<!-- End Summary [summary] -->

<!-- Start Table of Contents [toc] -->
## Table of Contents
<!-- $toc-max-depth=2 -->
* [@continuous-labs/sdk](#continuous-labssdk)
  * [SDK Installation](#sdk-installation)
  * [Requirements](#requirements)
  * [SDK Example Usage](#sdk-example-usage)
  * [Authentication](#authentication)
  * [Available Resources and Operations](#available-resources-and-operations)
  * [Standalone functions](#standalone-functions)
  * [Pagination](#pagination)
  * [File uploads](#file-uploads)
  * [Retries](#retries)
  * [Error Handling](#error-handling)
  * [Server Selection](#server-selection)
  * [Custom HTTP Client](#custom-http-client)
  * [Debugging](#debugging)
* [Development](#development)
  * [Maturity](#maturity)
  * [Contributions](#contributions)

<!-- End Table of Contents [toc] -->

<!-- Start SDK Installation [installation] -->
## SDK Installation

The SDK can be installed with either [npm](https://www.npmjs.com/), [pnpm](https://pnpm.io/), [bun](https://bun.sh/) or [yarn](https://classic.yarnpkg.com/en/) package managers.

### NPM

```bash
npm add @continuous-labs/sdk
```

### PNPM

```bash
pnpm add @continuous-labs/sdk
```

### Bun

```bash
bun add @continuous-labs/sdk
```

### Yarn

```bash
yarn add @continuous-labs/sdk
```

> [!NOTE]
> This package is published as an ES Module (ESM) only. For applications using
> CommonJS, use `await import("@continuous-labs/sdk")` to import and use this package.
<!-- End SDK Installation [installation] -->

<!-- Start Requirements [requirements] -->
## Requirements

For supported JavaScript runtimes, please consult [RUNTIMES.md](RUNTIMES.md).
<!-- End Requirements [requirements] -->

<!-- Start SDK Example Usage [usage] -->
## SDK Example Usage

### Example

```typescript
import { Continuous } from "@continuous-labs/sdk";

const continuous = new Continuous({
  apiKey: process.env["CONTINUOUS_API_KEY"] ?? "",
});

async function run() {
  const result = await continuous.apiBoxBuilds.list({});

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End SDK Example Usage [usage] -->

<!-- Start Authentication [security] -->
## Authentication

### Per-Client Security Schemes

This SDK supports the following security scheme globally:

| Name     | Type | Scheme      | Environment Variable |
| -------- | ---- | ----------- | -------------------- |
| `apiKey` | http | HTTP Bearer | `CONTINUOUS_API_KEY` |

To authenticate with the API the `apiKey` parameter must be set when initializing the SDK client instance. For example:
```typescript
import { Continuous } from "@continuous-labs/sdk";

const continuous = new Continuous({
  apiKey: process.env["CONTINUOUS_API_KEY"] ?? "",
});

async function run() {
  const result = await continuous.apiBoxBuilds.list({});

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End Authentication [security] -->

<!-- Start Available Resources and Operations [operations] -->
## Available Resources and Operations

<details open>
<summary>Available methods</summary>

### [ApiBoxBuilds](docs/sdks/apiboxbuilds/README.md)

* [list](docs/sdks/apiboxbuilds/README.md#list) - List API Box builds
* [create](docs/sdks/apiboxbuilds/README.md#create) - Create API Box build
* [delete](docs/sdks/apiboxbuilds/README.md#delete) - Delete API Box build
* [get](docs/sdks/apiboxbuilds/README.md#get) - Get API Box build
* [cancel](docs/sdks/apiboxbuilds/README.md#cancel) - Cancel API Box build
* [pause](docs/sdks/apiboxbuilds/README.md#pause) - Pause API Box build
* [resume](docs/sdks/apiboxbuilds/README.md#resume) - Resume API Box build

### [ApiBoxSnapshots](docs/sdks/apiboxsnapshots/README.md)

* [list](docs/sdks/apiboxsnapshots/README.md#list) - List API Box Snapshots
* [delete](docs/sdks/apiboxsnapshots/README.md#delete) - Delete API Box Snapshot
* [get](docs/sdks/apiboxsnapshots/README.md#get) - Get API Box Snapshot
* [update](docs/sdks/apiboxsnapshots/README.md#update) - Update API Box Snapshot
* [clone](docs/sdks/apiboxsnapshots/README.md#clone) - Clone API Box Snapshot
* [getModel](docs/sdks/apiboxsnapshots/README.md#getmodel) - Get API Box Snapshot model

### [ApiBoxes](docs/sdks/apiboxes/README.md)

* [list](docs/sdks/apiboxes/README.md#list) - List API Boxes
* [create](docs/sdks/apiboxes/README.md#create) - Create API Box
* [delete](docs/sdks/apiboxes/README.md#delete) - Delete API Box
* [get](docs/sdks/apiboxes/README.md#get) - Get API Box
* [update](docs/sdks/apiboxes/README.md#update) - Update API Box
* [importFiles](docs/sdks/apiboxes/README.md#importfiles) - Import API Box files
* [listRecords](docs/sdks/apiboxes/README.md#listrecords) - List API Box records
* [importRecords](docs/sdks/apiboxes/README.md#importrecords) - Import API Box records
* [listRecordCounts](docs/sdks/apiboxes/README.md#listrecordcounts) - List API Box record counts
* [save](docs/sdks/apiboxes/README.md#save) - Save API Box as Snapshot
* [start](docs/sdks/apiboxes/README.md#start) - Start API Box
* [listSteps](docs/sdks/apiboxes/README.md#liststeps) - List API Box steps
* [stop](docs/sdks/apiboxes/README.md#stop) - Stop API Box

### [CloudBoxSnapshots](docs/sdks/cloudboxsnapshots/README.md)

* [list](docs/sdks/cloudboxsnapshots/README.md#list) - List Cloud Box Snapshots
* [delete](docs/sdks/cloudboxsnapshots/README.md#delete) - Delete Cloud Box Snapshot
* [get](docs/sdks/cloudboxsnapshots/README.md#get) - Get Cloud Box Snapshot
* [update](docs/sdks/cloudboxsnapshots/README.md#update) - Update Cloud Box Snapshot

### [CloudBoxes](docs/sdks/cloudboxes/README.md)

* [list](docs/sdks/cloudboxes/README.md#list) - List Cloud Boxes
* [create](docs/sdks/cloudboxes/README.md#create) - Create Cloud Box
* [delete](docs/sdks/cloudboxes/README.md#delete) - Delete Cloud Box
* [get](docs/sdks/cloudboxes/README.md#get) - Get Cloud Box
* [update](docs/sdks/cloudboxes/README.md#update) - Update Cloud Box
* [listPublicAddresses](docs/sdks/cloudboxes/README.md#listpublicaddresses) - List Cloud Box public addresses
* [save](docs/sdks/cloudboxes/README.md#save) - Save Cloud Box as Snapshot
* [start](docs/sdks/cloudboxes/README.md#start) - Start Cloud Box
* [stop](docs/sdks/cloudboxes/README.md#stop) - Stop Cloud Box

### [Connect](docs/sdks/connect/README.md)

* [start](docs/sdks/connect/README.md#start) - Start connecting an agent
* [createToken](docs/sdks/connect/README.md#createtoken) - Get the agent's API key

### [Credentials](docs/sdks/credentials/README.md)

* [list](docs/sdks/credentials/README.md#list) - List credentials
* [create](docs/sdks/credentials/README.md#create) - Create credential
* [delete](docs/sdks/credentials/README.md#delete) - Delete credential
* [get](docs/sdks/credentials/README.md#get) - Get credential
* [update](docs/sdks/credentials/README.md#update) - Update credential

### [McpBoxBuilds](docs/sdks/mcpboxbuilds/README.md)

* [list](docs/sdks/mcpboxbuilds/README.md#list) - List MCP Box builds
* [create](docs/sdks/mcpboxbuilds/README.md#create) - Create MCP Box build
* [delete](docs/sdks/mcpboxbuilds/README.md#delete) - Delete MCP Box build
* [get](docs/sdks/mcpboxbuilds/README.md#get) - Get MCP Box build
* [cancel](docs/sdks/mcpboxbuilds/README.md#cancel) - Cancel MCP Box build
* [pause](docs/sdks/mcpboxbuilds/README.md#pause) - Pause MCP Box build
* [resume](docs/sdks/mcpboxbuilds/README.md#resume) - Resume MCP Box build

### [McpBoxSnapshots](docs/sdks/mcpboxsnapshots/README.md)

* [list](docs/sdks/mcpboxsnapshots/README.md#list) - List MCP Box Snapshots
* [delete](docs/sdks/mcpboxsnapshots/README.md#delete) - Delete MCP Box Snapshot
* [get](docs/sdks/mcpboxsnapshots/README.md#get) - Get MCP Box Snapshot
* [update](docs/sdks/mcpboxsnapshots/README.md#update) - Update MCP Box Snapshot
* [clone](docs/sdks/mcpboxsnapshots/README.md#clone) - Clone MCP Box Snapshot

### [McpBoxes](docs/sdks/mcpboxes/README.md)

* [list](docs/sdks/mcpboxes/README.md#list) - List MCP Boxes
* [create](docs/sdks/mcpboxes/README.md#create) - Create MCP Box
* [delete](docs/sdks/mcpboxes/README.md#delete) - Delete MCP Box
* [get](docs/sdks/mcpboxes/README.md#get) - Get MCP Box
* [update](docs/sdks/mcpboxes/README.md#update) - Update MCP Box
* [save](docs/sdks/mcpboxes/README.md#save) - Save MCP Box as Snapshot
* [start](docs/sdks/mcpboxes/README.md#start) - Start MCP Box
* [stop](docs/sdks/mcpboxes/README.md#stop) - Stop MCP Box

### [WebBoxBuilds](docs/sdks/webboxbuilds/README.md)

* [list](docs/sdks/webboxbuilds/README.md#list) - List Web Box builds
* [create](docs/sdks/webboxbuilds/README.md#create) - Create Web Box build
* [delete](docs/sdks/webboxbuilds/README.md#delete) - Delete Web Box build
* [get](docs/sdks/webboxbuilds/README.md#get) - Get Web Box build
* [cancel](docs/sdks/webboxbuilds/README.md#cancel) - Cancel Web Box build
* [pause](docs/sdks/webboxbuilds/README.md#pause) - Pause Web Box build
* [resume](docs/sdks/webboxbuilds/README.md#resume) - Resume Web Box build

### [WebBoxSnapshots](docs/sdks/webboxsnapshots/README.md)

* [list](docs/sdks/webboxsnapshots/README.md#list) - List Web Box Snapshots
* [delete](docs/sdks/webboxsnapshots/README.md#delete) - Delete Web Box Snapshot
* [get](docs/sdks/webboxsnapshots/README.md#get) - Get Web Box Snapshot
* [update](docs/sdks/webboxsnapshots/README.md#update) - Update Web Box Snapshot
* [clone](docs/sdks/webboxsnapshots/README.md#clone) - Clone Web Box Snapshot
* [getModel](docs/sdks/webboxsnapshots/README.md#getmodel) - Get Web Box Snapshot model

### [WebBoxes](docs/sdks/webboxes/README.md)

* [list](docs/sdks/webboxes/README.md#list) - List Web Boxes
* [create](docs/sdks/webboxes/README.md#create) - Create Web Box
* [delete](docs/sdks/webboxes/README.md#delete) - Delete Web Box
* [get](docs/sdks/webboxes/README.md#get) - Get Web Box
* [update](docs/sdks/webboxes/README.md#update) - Update Web Box
* [importFiles](docs/sdks/webboxes/README.md#importfiles) - Import Web Box files
* [listRecords](docs/sdks/webboxes/README.md#listrecords) - List Web Box records
* [importRecords](docs/sdks/webboxes/README.md#importrecords) - Import Web Box records
* [listRecordCounts](docs/sdks/webboxes/README.md#listrecordcounts) - List Web Box record counts
* [save](docs/sdks/webboxes/README.md#save) - Save Web Box as Snapshot
* [start](docs/sdks/webboxes/README.md#start) - Start Web Box
* [listSteps](docs/sdks/webboxes/README.md#liststeps) - List Web Box steps
* [stop](docs/sdks/webboxes/README.md#stop) - Stop Web Box

</details>
<!-- End Available Resources and Operations [operations] -->

<!-- Start Standalone functions [standalone-funcs] -->
## Standalone functions

All the methods listed above are available as standalone functions. These
functions are ideal for use in applications running in the browser, serverless
runtimes or other environments where application bundle size is a primary
concern. When using a bundler to build your application, all unused
functionality will be either excluded from the final bundle or tree-shaken away.

To read more about standalone functions, check [FUNCTIONS.md](./FUNCTIONS.md).

<details>

<summary>Available standalone functions</summary>

- [`apiBoxBuildsCancel`](docs/sdks/apiboxbuilds/README.md#cancel) - Cancel API Box build
- [`apiBoxBuildsCreate`](docs/sdks/apiboxbuilds/README.md#create) - Create API Box build
- [`apiBoxBuildsDelete`](docs/sdks/apiboxbuilds/README.md#delete) - Delete API Box build
- [`apiBoxBuildsGet`](docs/sdks/apiboxbuilds/README.md#get) - Get API Box build
- [`apiBoxBuildsList`](docs/sdks/apiboxbuilds/README.md#list) - List API Box builds
- [`apiBoxBuildsPause`](docs/sdks/apiboxbuilds/README.md#pause) - Pause API Box build
- [`apiBoxBuildsResume`](docs/sdks/apiboxbuilds/README.md#resume) - Resume API Box build
- [`apiBoxesCreate`](docs/sdks/apiboxes/README.md#create) - Create API Box
- [`apiBoxesDelete`](docs/sdks/apiboxes/README.md#delete) - Delete API Box
- [`apiBoxesGet`](docs/sdks/apiboxes/README.md#get) - Get API Box
- [`apiBoxesImportFiles`](docs/sdks/apiboxes/README.md#importfiles) - Import API Box files
- [`apiBoxesImportRecords`](docs/sdks/apiboxes/README.md#importrecords) - Import API Box records
- [`apiBoxesList`](docs/sdks/apiboxes/README.md#list) - List API Boxes
- [`apiBoxesListRecordCounts`](docs/sdks/apiboxes/README.md#listrecordcounts) - List API Box record counts
- [`apiBoxesListRecords`](docs/sdks/apiboxes/README.md#listrecords) - List API Box records
- [`apiBoxesListSteps`](docs/sdks/apiboxes/README.md#liststeps) - List API Box steps
- [`apiBoxesSave`](docs/sdks/apiboxes/README.md#save) - Save API Box as Snapshot
- [`apiBoxesStart`](docs/sdks/apiboxes/README.md#start) - Start API Box
- [`apiBoxesStop`](docs/sdks/apiboxes/README.md#stop) - Stop API Box
- [`apiBoxesUpdate`](docs/sdks/apiboxes/README.md#update) - Update API Box
- [`apiBoxSnapshotsClone`](docs/sdks/apiboxsnapshots/README.md#clone) - Clone API Box Snapshot
- [`apiBoxSnapshotsDelete`](docs/sdks/apiboxsnapshots/README.md#delete) - Delete API Box Snapshot
- [`apiBoxSnapshotsGet`](docs/sdks/apiboxsnapshots/README.md#get) - Get API Box Snapshot
- [`apiBoxSnapshotsGetModel`](docs/sdks/apiboxsnapshots/README.md#getmodel) - Get API Box Snapshot model
- [`apiBoxSnapshotsList`](docs/sdks/apiboxsnapshots/README.md#list) - List API Box Snapshots
- [`apiBoxSnapshotsUpdate`](docs/sdks/apiboxsnapshots/README.md#update) - Update API Box Snapshot
- [`cloudBoxesCreate`](docs/sdks/cloudboxes/README.md#create) - Create Cloud Box
- [`cloudBoxesDelete`](docs/sdks/cloudboxes/README.md#delete) - Delete Cloud Box
- [`cloudBoxesGet`](docs/sdks/cloudboxes/README.md#get) - Get Cloud Box
- [`cloudBoxesList`](docs/sdks/cloudboxes/README.md#list) - List Cloud Boxes
- [`cloudBoxesListPublicAddresses`](docs/sdks/cloudboxes/README.md#listpublicaddresses) - List Cloud Box public addresses
- [`cloudBoxesSave`](docs/sdks/cloudboxes/README.md#save) - Save Cloud Box as Snapshot
- [`cloudBoxesStart`](docs/sdks/cloudboxes/README.md#start) - Start Cloud Box
- [`cloudBoxesStop`](docs/sdks/cloudboxes/README.md#stop) - Stop Cloud Box
- [`cloudBoxesUpdate`](docs/sdks/cloudboxes/README.md#update) - Update Cloud Box
- [`cloudBoxSnapshotsDelete`](docs/sdks/cloudboxsnapshots/README.md#delete) - Delete Cloud Box Snapshot
- [`cloudBoxSnapshotsGet`](docs/sdks/cloudboxsnapshots/README.md#get) - Get Cloud Box Snapshot
- [`cloudBoxSnapshotsList`](docs/sdks/cloudboxsnapshots/README.md#list) - List Cloud Box Snapshots
- [`cloudBoxSnapshotsUpdate`](docs/sdks/cloudboxsnapshots/README.md#update) - Update Cloud Box Snapshot
- [`connectCreateToken`](docs/sdks/connect/README.md#createtoken) - Get the agent's API key
- [`connectStart`](docs/sdks/connect/README.md#start) - Start connecting an agent
- [`credentialsCreate`](docs/sdks/credentials/README.md#create) - Create credential
- [`credentialsDelete`](docs/sdks/credentials/README.md#delete) - Delete credential
- [`credentialsGet`](docs/sdks/credentials/README.md#get) - Get credential
- [`credentialsList`](docs/sdks/credentials/README.md#list) - List credentials
- [`credentialsUpdate`](docs/sdks/credentials/README.md#update) - Update credential
- [`mcpBoxBuildsCancel`](docs/sdks/mcpboxbuilds/README.md#cancel) - Cancel MCP Box build
- [`mcpBoxBuildsCreate`](docs/sdks/mcpboxbuilds/README.md#create) - Create MCP Box build
- [`mcpBoxBuildsDelete`](docs/sdks/mcpboxbuilds/README.md#delete) - Delete MCP Box build
- [`mcpBoxBuildsGet`](docs/sdks/mcpboxbuilds/README.md#get) - Get MCP Box build
- [`mcpBoxBuildsList`](docs/sdks/mcpboxbuilds/README.md#list) - List MCP Box builds
- [`mcpBoxBuildsPause`](docs/sdks/mcpboxbuilds/README.md#pause) - Pause MCP Box build
- [`mcpBoxBuildsResume`](docs/sdks/mcpboxbuilds/README.md#resume) - Resume MCP Box build
- [`mcpBoxesCreate`](docs/sdks/mcpboxes/README.md#create) - Create MCP Box
- [`mcpBoxesDelete`](docs/sdks/mcpboxes/README.md#delete) - Delete MCP Box
- [`mcpBoxesGet`](docs/sdks/mcpboxes/README.md#get) - Get MCP Box
- [`mcpBoxesList`](docs/sdks/mcpboxes/README.md#list) - List MCP Boxes
- [`mcpBoxesSave`](docs/sdks/mcpboxes/README.md#save) - Save MCP Box as Snapshot
- [`mcpBoxesStart`](docs/sdks/mcpboxes/README.md#start) - Start MCP Box
- [`mcpBoxesStop`](docs/sdks/mcpboxes/README.md#stop) - Stop MCP Box
- [`mcpBoxesUpdate`](docs/sdks/mcpboxes/README.md#update) - Update MCP Box
- [`mcpBoxSnapshotsClone`](docs/sdks/mcpboxsnapshots/README.md#clone) - Clone MCP Box Snapshot
- [`mcpBoxSnapshotsDelete`](docs/sdks/mcpboxsnapshots/README.md#delete) - Delete MCP Box Snapshot
- [`mcpBoxSnapshotsGet`](docs/sdks/mcpboxsnapshots/README.md#get) - Get MCP Box Snapshot
- [`mcpBoxSnapshotsList`](docs/sdks/mcpboxsnapshots/README.md#list) - List MCP Box Snapshots
- [`mcpBoxSnapshotsUpdate`](docs/sdks/mcpboxsnapshots/README.md#update) - Update MCP Box Snapshot
- [`webBoxBuildsCancel`](docs/sdks/webboxbuilds/README.md#cancel) - Cancel Web Box build
- [`webBoxBuildsCreate`](docs/sdks/webboxbuilds/README.md#create) - Create Web Box build
- [`webBoxBuildsDelete`](docs/sdks/webboxbuilds/README.md#delete) - Delete Web Box build
- [`webBoxBuildsGet`](docs/sdks/webboxbuilds/README.md#get) - Get Web Box build
- [`webBoxBuildsList`](docs/sdks/webboxbuilds/README.md#list) - List Web Box builds
- [`webBoxBuildsPause`](docs/sdks/webboxbuilds/README.md#pause) - Pause Web Box build
- [`webBoxBuildsResume`](docs/sdks/webboxbuilds/README.md#resume) - Resume Web Box build
- [`webBoxesCreate`](docs/sdks/webboxes/README.md#create) - Create Web Box
- [`webBoxesDelete`](docs/sdks/webboxes/README.md#delete) - Delete Web Box
- [`webBoxesGet`](docs/sdks/webboxes/README.md#get) - Get Web Box
- [`webBoxesImportFiles`](docs/sdks/webboxes/README.md#importfiles) - Import Web Box files
- [`webBoxesImportRecords`](docs/sdks/webboxes/README.md#importrecords) - Import Web Box records
- [`webBoxesList`](docs/sdks/webboxes/README.md#list) - List Web Boxes
- [`webBoxesListRecordCounts`](docs/sdks/webboxes/README.md#listrecordcounts) - List Web Box record counts
- [`webBoxesListRecords`](docs/sdks/webboxes/README.md#listrecords) - List Web Box records
- [`webBoxesListSteps`](docs/sdks/webboxes/README.md#liststeps) - List Web Box steps
- [`webBoxesSave`](docs/sdks/webboxes/README.md#save) - Save Web Box as Snapshot
- [`webBoxesStart`](docs/sdks/webboxes/README.md#start) - Start Web Box
- [`webBoxesStop`](docs/sdks/webboxes/README.md#stop) - Stop Web Box
- [`webBoxesUpdate`](docs/sdks/webboxes/README.md#update) - Update Web Box
- [`webBoxSnapshotsClone`](docs/sdks/webboxsnapshots/README.md#clone) - Clone Web Box Snapshot
- [`webBoxSnapshotsDelete`](docs/sdks/webboxsnapshots/README.md#delete) - Delete Web Box Snapshot
- [`webBoxSnapshotsGet`](docs/sdks/webboxsnapshots/README.md#get) - Get Web Box Snapshot
- [`webBoxSnapshotsGetModel`](docs/sdks/webboxsnapshots/README.md#getmodel) - Get Web Box Snapshot model
- [`webBoxSnapshotsList`](docs/sdks/webboxsnapshots/README.md#list) - List Web Box Snapshots
- [`webBoxSnapshotsUpdate`](docs/sdks/webboxsnapshots/README.md#update) - Update Web Box Snapshot

</details>
<!-- End Standalone functions [standalone-funcs] -->

<!-- Start Pagination [pagination] -->
## Pagination

Some of the endpoints in this SDK support pagination. To use pagination, you
make your SDK calls as usual, but the returned response object will also be an
async iterable that can be consumed using the [`for await...of`][for-await-of]
syntax.

[for-await-of]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of

Here's an example of one such pagination call:

```typescript
import { Continuous } from "@continuous-labs/sdk";

const continuous = new Continuous({
  apiKey: process.env["CONTINUOUS_API_KEY"] ?? "",
});

async function run() {
  const result = await continuous.apiBoxBuilds.list({});

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End Pagination [pagination] -->

<!-- Start File uploads [file-upload] -->
## File uploads

Certain SDK methods accept files as part of a multi-part request. It is possible and typically recommended to upload files as a stream rather than reading the entire contents into memory. This avoids excessive memory consumption and potentially crashing with out-of-memory errors when working with very large files. The following example demonstrates how to attach a file stream to a request.

> [!TIP]
>
> Depending on your JavaScript runtime, there are convenient utilities that return a handle to a file without reading the entire contents into memory:
>
> - **Node.js v20+:** Since v20, Node.js comes with a native `openAsBlob` function in [`node:fs`](https://nodejs.org/docs/latest-v20.x/api/fs.html#fsopenasblobpath-options).
> - **Bun:** The native [`Bun.file`](https://bun.sh/docs/api/file-io#reading-files-bun-file) function produces a file handle that can be used for streaming file uploads.
> - **Browsers:** All supported browsers return an instance to a [`File`](https://developer.mozilla.org/en-US/docs/Web/API/File) when reading the value from an `<input type="file">` element.
> - **Node.js v18:** A file stream can be created using the `fileFrom` helper from [`fetch-blob/from.js`](https://www.npmjs.com/package/fetch-blob).

```typescript
import { Continuous } from "@continuous-labs/sdk";

const continuous = new Continuous({
  apiKey: process.env["CONTINUOUS_API_KEY"] ?? "",
});

async function run() {
  const result = await continuous.apiBoxBuilds.create({
    body: {
      request: {},
    },
  });

  console.log(result);
}

run();

```
<!-- End File uploads [file-upload] -->

<!-- Start Retries [retries] -->
## Retries

Some of the endpoints in this SDK support retries.  If you use the SDK without any configuration, it will fall back to the default retry strategy provided by the API.  However, the default retry strategy can be overridden on a per-operation basis, or across the entire SDK.

To change the default retry strategy for a single API call, simply provide a retryConfig object to the call:
```typescript
import { Continuous } from "@continuous-labs/sdk";

const continuous = new Continuous({
  apiKey: process.env["CONTINUOUS_API_KEY"] ?? "",
});

async function run() {
  const result = await continuous.apiBoxBuilds.list({}, {
    retries: {
      strategy: "backoff",
      backoff: {
        initialInterval: 1,
        maxInterval: 50,
        exponent: 1.1,
        maxElapsedTime: 100,
      },
      retryConnectionErrors: false,
    },
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();

```

If you'd like to override the default retry strategy for all operations that support retries, you can provide a retryConfig at SDK initialization:
```typescript
import { Continuous } from "@continuous-labs/sdk";

const continuous = new Continuous({
  retryConfig: {
    strategy: "backoff",
    backoff: {
      initialInterval: 1,
      maxInterval: 50,
      exponent: 1.1,
      maxElapsedTime: 100,
    },
    retryConnectionErrors: false,
  },
  apiKey: process.env["CONTINUOUS_API_KEY"] ?? "",
});

async function run() {
  const result = await continuous.apiBoxBuilds.list({});

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End Retries [retries] -->

<!-- Start Error Handling [errors] -->
## Error Handling

[`ContinuousError`](./src/models/errors/continuous-error.ts) is the base class for all HTTP error responses. It has the following properties:

| Property            | Type       | Description                                                                             |
| ------------------- | ---------- | --------------------------------------------------------------------------------------- |
| `error.message`     | `string`   | Error message                                                                           |
| `error.statusCode`  | `number`   | HTTP response status code eg `404`                                                      |
| `error.headers`     | `Headers`  | HTTP response headers                                                                   |
| `error.body`        | `string`   | HTTP body. Can be empty string if no body is returned.                                  |
| `error.rawResponse` | `Response` | Raw HTTP response                                                                       |
| `error.data$`       |            | Optional. Some errors may contain structured data. [See Error Classes](#error-classes). |

### Example
```typescript
import { Continuous } from "@continuous-labs/sdk";
import * as errors from "@continuous-labs/sdk/models/errors";

const continuous = new Continuous({
  apiKey: process.env["CONTINUOUS_API_KEY"] ?? "",
});

async function run() {
  try {
    const result = await continuous.apiBoxBuilds.list({});

    for await (const page of result) {
      console.log(page);
    }
  } catch (error) {
    // The base class for HTTP error responses
    if (error instanceof errors.ContinuousError) {
      console.log(error.message);
      console.log(error.statusCode);
      console.log(error.body);
      console.log(error.headers);

      // Depending on the method different errors may be thrown
      if (error instanceof errors.APIError) {
        console.log(error.data$.code); // string
        console.log(error.data$.detail); // string
        console.log(error.data$.records); // models.RecordsRefusal
        console.log(error.data$.validation); // models.SpecificationValidation
      }
    }
  }
}

run();

```

### Error Classes
**Primary errors:**
* [`ContinuousError`](./src/models/errors/continuous-error.ts): The base class for HTTP error responses.
  * [`APIError`](./src/models/errors/api-error.ts): Bad Request.

<details><summary>Less common errors (6)</summary>

<br />

**Network errors:**
* [`ConnectionError`](./src/models/errors/http-client-errors.ts): HTTP client was unable to make a request to a server.
* [`RequestTimeoutError`](./src/models/errors/http-client-errors.ts): HTTP request timed out due to an AbortSignal signal.
* [`RequestAbortedError`](./src/models/errors/http-client-errors.ts): HTTP request was aborted by the client.
* [`InvalidRequestError`](./src/models/errors/http-client-errors.ts): Any input used to create a request is invalid.
* [`UnexpectedClientError`](./src/models/errors/http-client-errors.ts): Unrecognised or unexpected error.


**Inherit from [`ContinuousError`](./src/models/errors/continuous-error.ts)**:
* [`ResponseValidationError`](./src/models/errors/response-validation-error.ts): Type mismatch between the data returned from the server and the structure expected by the SDK. See `error.rawValue` for the raw value and `error.pretty()` for a nicely formatted multi-line string.

</details>
<!-- End Error Handling [errors] -->

<!-- Start Server Selection [server] -->
## Server Selection

### Override Server URL Per-Client

The default server can be overridden globally by passing a URL to the `serverURL: string` optional parameter when initializing the SDK client instance. For example:
```typescript
import { Continuous } from "@continuous-labs/sdk";

const continuous = new Continuous({
  serverURL: "https://api.continuouslabs.ai",
  apiKey: process.env["CONTINUOUS_API_KEY"] ?? "",
});

async function run() {
  const result = await continuous.apiBoxBuilds.list({});

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End Server Selection [server] -->

<!-- Start Custom HTTP Client [http-client] -->
## Custom HTTP Client

The TypeScript SDK makes API calls using an `HTTPClient` that wraps the native
[Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API). This
client is a thin wrapper around `fetch` and provides the ability to attach hooks
around the request lifecycle that can be used to modify the request or handle
errors and response.

The `HTTPClient` constructor takes an optional `fetcher` argument that can be
used to integrate a third-party HTTP client or when writing tests to mock out
the HTTP client and feed in fixtures.

The following example shows how to:
- route requests through a proxy server using [undici](https://www.npmjs.com/package/undici)'s ProxyAgent
- use the `"beforeRequest"` hook to add a custom header and a timeout to requests
- use the `"requestError"` hook to log errors

```typescript
import { Continuous } from "@continuous-labs/sdk";
import { ProxyAgent } from "undici";
import { HTTPClient } from "@continuous-labs/sdk/lib/http";

const dispatcher = new ProxyAgent("http://proxy.example.com:8080");

const httpClient = new HTTPClient({
  // 'fetcher' takes a function that has the same signature as native 'fetch'.
  fetcher: (input, init) =>
    // 'dispatcher' is specific to undici and not part of the standard Fetch API.
    fetch(input, { ...init, dispatcher } as RequestInit),
});

httpClient.addHook("beforeRequest", (request) => {
  const nextRequest = new Request(request, {
    signal: request.signal || AbortSignal.timeout(5000)
  });

  nextRequest.headers.set("x-custom-header", "custom value");

  return nextRequest;
});

httpClient.addHook("requestError", (error, request) => {
  console.group("Request Error");
  console.log("Reason:", `${error}`);
  console.log("Endpoint:", `${request.method} ${request.url}`);
  console.groupEnd();
});

const sdk = new Continuous({ httpClient: httpClient });
```
<!-- End Custom HTTP Client [http-client] -->

<!-- Start Debugging [debug] -->
## Debugging

You can setup your SDK to emit debug logs for SDK requests and responses.

You can pass a logger that matches `console`'s interface as an SDK option.

> [!WARNING]
> Beware that debug logging will reveal secrets, like API tokens in headers, in log messages printed to a console or files. It's recommended to use this feature only during local development and not in production.

```typescript
import { Continuous } from "@continuous-labs/sdk";

const sdk = new Continuous({ debugLogger: console });
```

You can also enable a default debug logger by setting an environment variable `CONTINUOUS_DEBUG` to true.
<!-- End Debugging [debug] -->

<!-- Placeholder for Future Speakeasy SDK Sections -->

# Development

## Maturity

This SDK is in beta, and there may be breaking changes between versions without a major version update. Therefore, we recommend pinning usage
to a specific package version. This way, you can install the same version each time without breaking changes unless you are intentionally
looking for the latest version.

## Contributions

While we value open-source contributions to this SDK, this library is generated programmatically. Any manual changes added to internal files will be overwritten on the next generation. 
We look forward to hearing your feedback. Feel free to open a PR or an issue with a proof of concept and we'll do our best to include it in a future release. 

### SDK Created by [Speakeasy](https://www.speakeasy.com/?utm_source=@continuous-labs/sdk&utm_campaign=typescript)
