const allowedOrigins = (Deno.env.get("LANCINET_ALLOWED_ORIGINS") || "https://im-energie.com,https://www.im-energie.com")
  .split(",").map((value) => value.trim()).filter(Boolean);

const allowedTypes = new Set([
  "application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/csv", "text/plain", "image/png", "image/jpeg", "image/webp"
]);
const allowedExtensions = new Set(["pdf", "doc", "docx", "xls", "xlsx", "csv", "txt", "png", "jpg", "jpeg", "webp"]);
const MAX_BYTES = 10 * 1024 * 1024;
const MAX_FILES = 3;
const MAX_TOTAL_BYTES = 30 * 1024 * 1024;

function cors(origin: string) {
  return { "Access-Control-Allow-Origin": origin, "Vary": "Origin", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };
}
function json(body: unknown, status: number, origin: string) { return new Response(JSON.stringify(body), { status, headers: cors(origin) }); }

Deno.serve(async (request) => {
  const origin = request.headers.get("origin") || "";
  if (!allowedOrigins.includes(origin)) return new Response(JSON.stringify({ error: "origin_not_allowed" }), { status: 403, headers: { "Content-Type": "application/json" } });
  if (request.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405, origin);
  try {
    const form = await request.formData();
    const file = form.get("file");
    const reference = String(form.get("lead_reference") || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 80);
    if (!(file instanceof File) || !reference) return json({ error: "invalid_request" }, 400, origin);
    const extension = (file.name.split(".").pop() || "").toLowerCase();
    if (!allowedTypes.has(file.type) || !allowedExtensions.has(extension)) return json({ error: "file_type_not_allowed" }, 415, origin);
    if (!file.size || file.size > MAX_BYTES) return json({ error: "file_too_large" }, 413, origin);

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const existingResponse = await fetch(`${supabaseUrl}/storage/v1/object/list/lancinet-private`, {
      method: "POST",
      headers: { "Authorization": `Bearer ${serviceKey}`, "apikey": serviceKey, "Content-Type": "application/json" },
      body: JSON.stringify({ prefix: reference, limit: 100, offset: 0, sortBy: { column: "name", order: "asc" } })
    });
    if (!existingResponse.ok) return json({ error: "storage_check_failed" }, 502, origin);
    const existing = await existingResponse.json();
    const stored = Array.isArray(existing) ? existing : [];
    const storedBytes = stored.reduce((sum: number, item: { metadata?: { size?: number } }) => sum + Number(item?.metadata?.size || 0), 0);
    if (stored.length >= MAX_FILES) return json({ error: "too_many_files" }, 409, origin);
    if (storedBytes + file.size > MAX_TOTAL_BYTES) return json({ error: "total_too_large" }, 413, origin);
    const path = `${reference}/${crypto.randomUUID()}.${extension}`;
    const upload = await fetch(`${supabaseUrl}/storage/v1/object/lancinet-private/${path}`, {
      method: "POST",
      headers: { "Authorization": `Bearer ${serviceKey}`, "apikey": serviceKey, "Content-Type": file.type, "x-upsert": "false" },
      body: file
    });
    if (!upload.ok) return json({ error: "storage_failed" }, 502, origin);
    return json({ path, name: file.name }, 201, origin);
  } catch (_) {
    return json({ error: "upload_failed" }, 500, origin);
  }
});
