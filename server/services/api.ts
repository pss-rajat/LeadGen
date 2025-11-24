// client/src/services/api.ts
// Lightweight API wrapper for frontend to call backend
// Adjust baseUrl if your dev server doesn't proxy to /api
const BASE = ""; // empty means same origin; if using Vite dev server w/o proxy use "http://localhost:5000"

type SearchRequest = {
  userId: string;
  product_name: string;
  description?: string;
  region?: string;
};

export async function searchLeads(payload: SearchRequest) {
  const url = `${BASE}/api/lubricant/search`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || err.message || `Search failed (${res.status})`);
  }
  return res.json();
}

/**
 * Download Excel via backend proxy.
 * Saves file to user's browser.
 */
export async function downloadExcel(fileName: string) {
  const url = `${BASE}/api/lubricant/export`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ file_name: fileName }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || err.message || `Download failed (${res.status})`);
  }

  const blob = await res.blob();
  // Suggest filename (if content-disposition absent)
  const suggested = fileName || "leads.xlsx";
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = suggested;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}
