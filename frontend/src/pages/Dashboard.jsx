import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard({ token }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    if (!token) return;

    const fetchJobs = async () => {
      const res = await api.get("/jobs", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setJobs(res.data);
    };

    fetchJobs();
  }, [token]);

  return (
    <div>
      <h2>My Job Applications</h2>

      {jobs.length === 0 ? (
        <p>No applications</p>
      ) : (
        <ul>
          {jobs.map(job => (
            <li key={job.id}>
              {job.company} – {job.role} ({job.status})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
