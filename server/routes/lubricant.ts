// server/routes/lubricant.ts
import express from "express";
import { runSearchAndConsumeCredit } from "../services/searchService.js";
import { downloadExcelFile } from "../services/lubricantClient.js";

const router = express.Router();

/**
 * POST /api/lubricant/search
 * (Because routes.ts mounts: app.use("/api/lubricant", router))
 */
router.post("/search", async (req, res) => {
  try {
    const { product_name, description, region } = req.body;
    const userId =
      req.body.userId ||
      req.headers["x-user-id"];

    if (!userId) {
      return res.status(400).json({ error: "missing_user_id" });
    }

    const result = await runSearchAndConsumeCredit({
      userId,
      product_name,
      description,
      region,
      pageSize: 100,
    });

    return res.json(result);

  } catch (err: any) {
    console.error("search error:", err);

    if (err?.status) {
      return res
        .status(err.status)
        .json({ error: err.message || "error" });
    }

    return res.status(500).json({ error: "internal_error" });
  }
});

/**
 * POST /api/lubricant/export
 * Body: { file_name: "synthetic_companies_2025....xlsx" }
 */
router.post("/export", async (req, res) => {
  try {
    const { file_name } = req.body;

    if (!file_name) {
      return res.status(400).json({ error: "missing_file_name" });
    }

    const { buffer, headers } = await downloadExcelFile(file_name);

    // Forward content type from external API
    if (headers["content-type"])
      res.setHeader("Content-Type", headers["content-type"]);

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${file_name}"`
    );

    return res.send(Buffer.from(buffer));

  } catch (err: any) {
    console.error("export error:", err);
    return res.status(500).json({
      error: "download_failed",
      detail: err?.message,
    });
  }
});

export default router;
