export const MAX_REQUEST_BODY_BYTES = 64 * 1024;

export type LimitedJsonResult = { ok: true; data: unknown } | { ok: false; reason: "invalid" | "too_large" };

export async function readLimitedJson(request: Request, maxBytes = MAX_REQUEST_BODY_BYTES): Promise<LimitedJsonResult> {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxBytes) return { ok: false, reason: "too_large" };

  const reader = request.body?.getReader();
  if (!reader) return { ok: false, reason: "invalid" };

  const bytes = new Uint8Array(maxBytes);
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBytes) {
        await reader.cancel().catch(() => {});
        return { ok: false, reason: "too_large" };
      }
      bytes.set(value, length - value.byteLength);
    }

    return { ok: true, data: JSON.parse(new TextDecoder().decode(bytes.subarray(0, length))) as unknown };
  } catch {
    return { ok: false, reason: "invalid" };
  }
}
