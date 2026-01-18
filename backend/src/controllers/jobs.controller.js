const pool = require("../db");

exports.createJob = async (req, res) => {
  try {
    const { company, role, status, applied_date, notes } = req.body;
    const userId = req.user.userId;

    await pool.query(
      `INSERT INTO public.applications 
       (user_id, company, role, status, applied_date, notes)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [userId, company, role, status, applied_date, notes]
    );

    res.status(201).json({ message: "Job application added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getJobs = async (req, res) => {
  try {
    const userId = req.user.userId;

    const result = await pool.query(
      "SELECT * FROM public.applications WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
