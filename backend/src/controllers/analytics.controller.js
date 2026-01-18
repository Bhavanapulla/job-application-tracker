const pool = require("../db");

exports.getSummary = async (req, res) => {
  try {
    const userId = req.user.userId;

    const totalResult = await pool.query(
      "SELECT COUNT(*) FROM public.applications WHERE user_id = $1",
      [userId]
    );

    const interviewResult = await pool.query(
      "SELECT COUNT(*) FROM public.applications WHERE user_id = $1 AND status = 'INTERVIEW'",
      [userId]
    );

    const rejectedResult = await pool.query(
      "SELECT COUNT(*) FROM public.applications WHERE user_id = $1 AND status = 'REJECTED'",
      [userId]
    );

    const total = Number(totalResult.rows[0].count);
    const interviews = Number(interviewResult.rows[0].count);
    const rejected = Number(rejectedResult.rows[0].count);

    const interviewRate =
      total === 0 ? 0 : Math.round((interviews / total) * 100);

    res.json({
      totalApplications: total,
      interviews,
      rejected,
      interviewRate,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
