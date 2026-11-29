import express from "express";
import db from "../config/db.js";

const router = express.Router();

// Dashboard Statistics
router.get("/:userId", async (req, res) => {

  try {

    const userId = req.params.userId;

    const sql = `
      SELECT
        COUNT(*) AS total,
        SUM(status = 'Pending') AS pending,
        SUM(status = 'Verified') AS verified,
        SUM(status = 'Rescued') AS rescued
      FROM reports
      WHERE user_id = ?
    `;

    const [rows] = await db.query(sql, [userId]);

    res.json({
      total: rows[0].total || 0,
      pending: rows[0].pending || 0,
      verified: rows[0].verified || 0,
      rescued: rows[0].rescued || 0,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Database Error"
    });

  }

});

export default router;