import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";

const number = new Intl.NumberFormat("en-IN");

export function Traffic() {
  const [days, setDays] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState(7);
  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const report = await api.get("/api/traffic");
      if (!Array.isArray(report?.days)) throw new Error("The traffic report is unavailable.");
      setDays(report.days);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);

  const recent = days?.slice(0, period) ?? [];
  const visits = recent.reduce((total, day) => total + day.visits, 0);
  const views = recent.reduce((total, day) => total + day.views, 0);
  return (
    <section aria-labelledby="traffic-heading">
      <h2 id="traffic-heading">Website traffic</h2>
      <p className="note">A visit is a browser tab that viewed the site on a given day. Dates use India Standard Time.</p>
      <div className="admin-tabs">
        <label className="f">Date range
          <select value={period} onChange={event => setPeriod(Number(event.target.value))}>
            <option value={1}>Today</option>
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
          </select>
        </label>
        <button className="btn ghost small" onClick={refresh} disabled={loading}>Refresh</button>
      </div>
      {loading && <p role="status">Loading traffic…</p>}
      {error && <p role="alert">{error}</p>}
      {days && !error && <>
        <p><strong>{number.format(visits)}</strong> visits · <strong>{number.format(views)}</strong> page views</p>
        {!views && <p className="note">No traffic recorded in this period yet.</p>}
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th scope="col">Date</th><th scope="col">Visits</th><th scope="col">Page views</th></tr></thead>
            <tbody>{recent.map(day => (
              <tr key={day.day}><th scope="row">{day.day}</th><td>{number.format(day.visits)}</td><td>{number.format(day.views)}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </>}
    </section>
  );
}
