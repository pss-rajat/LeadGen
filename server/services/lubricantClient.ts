// server/services/lubricantClient.ts
import axios from "axios";
import axiosRetry, { exponentialDelay, isNetworkOrIdempotentRequestError } from "axios-retry";

const BASE = "https://lubricant.phylon.in";

const client = axios.create({
  baseURL: BASE,
  timeout: 60_000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// retries for transient network/errors (3 attempts)
axiosRetry(client, {
  retries: 3,
  retryCondition: (err) => {
    // keep default idempotent / network errors + treat 429 as retryable
    if (err?.response?.status === 429) return true;
    return isNetworkOrIdempotentRequestError(err);
  },
  retryDelay: exponentialDelay,
});

/**
 * Call external find-customers endpoint.
 * Returns the parsed JSON (companies, excel_file_name, download_excel_link)
 */
export async function findCustomers(payload: {
  product_name: string;
  description?: string;
  region?: string;
}) {
  const resp = await client.post("/find-customers/", payload);
  return resp.data;
}

/**
 * Download excel file from external service.
 * Returns { buffer, headers } where buffer is the file contents (ArrayBuffer)
 */
export async function downloadExcelFile(fileName: string) {
  // The external URL uses query param file_name
  const url = `/download-excel?file_name=${encodeURIComponent(fileName)}`;
  const resp = await client.get(url, { responseType: "arraybuffer", timeout: 120_000 });
  return { buffer: resp.data, headers: resp.headers };
}
