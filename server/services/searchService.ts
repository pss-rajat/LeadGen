// server/services/searchService.ts
import { PoolClient } from "pg";
import { pool } from "../db";
import { findCustomers } from "./lubricantClient.js";

/**
 * Run a lead search that consumes 1 credit.
 *
 * Returns:
 * {
 *   searchId,
 *   companies,
 *   remainingCredits,
 *   export: { fileName, url } | null
 * }
 */
export async function runSearchAndConsumeCredit(opts: {
  userId: string;
  product_name: string;
  description?: string;
  region?: string;
  pageSize?: number;
}) {
  const {
    userId,
    product_name,
    description = "",
    region = "",
    pageSize = 100,
  } = opts;

  const client: PoolClient = await pool.connect();

  try {
    await client.query("BEGIN");

    // Lock user
    const uRes = await client.query(
      "SELECT credits FROM users WHERE id = $1 FOR UPDATE",
      [userId]
    );

    if (uRes.rowCount === 0) {
      await client.query("ROLLBACK");
      throw { status: 404, message: "user_not_found" };
    }

    const credits = uRes.rows[0].credits ?? 0;

    if (credits < 1) {
      await client.query("ROLLBACK");
      throw { status: 402, message: "insufficient_credits" };
    }

    // Deduct 1 credit
    await client.query(
      "UPDATE users SET credits = credits - 1, updated_at = now() WHERE id = $1",
      [userId]
    );

    // ------------------------------------------------
    // 🔥 External API (Lubricant Search)
    // ------------------------------------------------
    const data = await findCustomers({
      product_name,
      description,
      region,
    });

    const companies = Array.isArray(data.companies) ? data.companies : [];

    // Insert into searches
    const searchSql = `
      INSERT INTO searches (
        user_id,
        query_text,
        page_size,
        leads_count,
        credits_consumed,
        engine_source,
        metadata,
        created_at
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,now())
      RETURNING id
    `;

    const searchParams = [
      userId,
      product_name,
      pageSize,
      companies.length,
      1,
      data.engine_source ?? "lubricant_api",
      JSON.stringify(data),
    ];

    const searchRes = await client.query(searchSql, searchParams);
    const searchId = searchRes.rows[0].id;

    // ------------------------------------------------
    // Insert companies (1 by 1 because schema varies)
    // ------------------------------------------------
    const insertCompanySQL = `
      INSERT INTO lubricant_companies (
        search_id,
        user_id,
        company_name,
        location,
        source,
        industry_type,
        mobile_number,
        email_id,
        raw_payload,
        created_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,now())
    `;

    for (const c of companies) {
      await client.query(insertCompanySQL, [
        searchId,
        userId,
        c.company_name ?? null,
        c.location ?? null,
        c.source ?? "synthetic_api",
        c.industry_type ?? null,
        c.mobile_number ?? null,
        c.email_id ?? null,
        JSON.stringify(c),
      ]);
    }

    // ------------------------------------------------
    // Save export metadata if external API returned file
    // ------------------------------------------------
    if (data?.excel_file_name) {
      await client.query(
        `INSERT INTO exports (
          user_id,
          search_id,
          format,
          file_name,
          file_url,
          created_at
        ) VALUES ($1,$2,'xlsx',$3,$4,now())`,
        [userId, searchId, data.excel_file_name, data.download_excel_link]
      );
    }

    await client.query("COMMIT");

    // Remaining credits
    const updated = await client.query("SELECT credits FROM users WHERE id = $1", [userId]);
    const remainingCredits = updated.rows[0].credits;

    return {
      searchId,
      companies,
      remainingCredits,
      export: data?.excel_file_name
        ? {
            fileName: data.excel_file_name,
            url: data.download_excel_link,
          }
        : null,
    };
  } catch (err: any) {
    // ensure rollback if something failed after BEGIN
    await client.query("ROLLBACK").catch(() => {});
    // If caller intentionally threw a structured error {status, message} rethrow it
    if (err && typeof err === "object" && ("status" in err || "message" in err)) {
      throw err;
    }
    // otherwise wrap as internal error
    throw {
      status: 500,
      message: (err && err.message) ? err.message : "internal_error",
      raw: err,
    };
  } finally {
    client.release();
  }
}
