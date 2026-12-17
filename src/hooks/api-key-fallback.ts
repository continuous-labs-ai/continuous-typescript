import { BeforeRequestContext, BeforeRequestHook } from "./types.js";

/**
 * Sends the key in CONTINUOUS_API_KEY_AUTH, the variable earlier SDK versions read,
 * when the client has no API key and CONTINUOUS_API_KEY is not set.
 */
export class APIKeyFallbackHook implements BeforeRequestHook {
  beforeRequest(_hookCtx: BeforeRequestContext, request: Request): Request {
    if (request.headers.has("Authorization")) {
      return request;
    }
    const env = (globalThis as {
      process?: { env?: Record<string, string | undefined> };
      Deno?: { env?: { get?: (name: string) => string | undefined } };
    });
    const read = (name: string) =>
      env.process?.env?.[name] ?? env.Deno?.env?.get?.(name);
    if (read("CONTINUOUS_API_KEY")) {
      return request;
    }
    const key = read("CONTINUOUS_API_KEY_AUTH");
    if (!key) {
      return request;
    }
    const headers = new Headers(request.headers);
    headers.set(
      "Authorization",
      key.slice(0, 7).toLowerCase() === "bearer " ? key : `Bearer ${key}`,
    );
    return new Request(request, { headers });
  }
}
