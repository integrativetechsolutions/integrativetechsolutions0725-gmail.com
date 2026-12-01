import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";

const number = new Intl.NumberFormat("en-IN");
const date = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
const countries = new Intl.DisplayNames("en-IN", { type: "region" });

function Breakdown({ title, rows, country = false, pages = false }) {
  const highest = rows[0]?.[pages ? "views" : "visits"] || 1;
  return (
    <section className="traffic-panel">
      <h3>{title}</h3>
      {rows.length ? <div className="table-wrap">
        <table className="table traffic-table">
          <thead><tr><th scope="col">{pages ? "Page" : "Group"}</th>
            {!pages && <th scope="col">Visits</th>}
            <th scope="col">Page views</th></tr></thead>
          <tbody>{rows.map(row => {
            const label = country && /^[A-Z]{2}$/.test(row._id) ? countries.of(row._id) : row._id;
            return <tr key={row._id}>
              <th scope="row">{label === "/" ? "Home" : label}
                <span className="traffic-bar" aria-hidden="true">
                  <span style={{ width: (row[pages ? "views" : "visits"] / highest * 100) + "%" }} />
                </span>
              </th>
              {!pages && <td>{number.format(row.visits)}</td>}
              <td>{number.format(row.views)}</td>
            </tr>;
          })}</tbody>
        </table>
      </div> : <p className="note">No details recorded for this period yet.</p>}
    </section>
  );
}

export function Traffic() {
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState(7);
  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await api.get("/api/traffic?days=" + period);
      if (!Array.isArray(result?.days)) throw new Error("The traffic report is unavailable.");
      setReport(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [period]);
  useEffect(() => { refresh(); }, [refresh]);

  const recent = report?.days.slice(0, period) ?? [];
  const visits = recent.reduce((total, day) => total + day.visits, 0);
  const views = recent.reduce((total, day) => total + day.views, 0);
  return (
    <section aria-labelledby="traffic-heading">
      <h2 id="traffic-heading">Website traffic</h2>
      <p className="note">Visits count browser tabs once per day. Dates use India Standard Time.</p>
      <div className="traffic-controls">
        <label className="f">Date range
          <select value={period} disabled={loading} onChange={event => {
            setReport(null);
            setPeriod(Number(event.target.value));
          }}>
            <option value={1}>Today</option>
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
          </select>
        </label>
        <button className="btn ghost small" onClick={refresh} disabled={loading}>Refresh</button>
      </div>
      {loading && <p role="status">Loading traffic…</p>}
      {error && <p role="alert">{error}</p>}
      {report && !error && <>
        <dl className="traffic-grid traffic-totals">
          <div className="traffic-panel"><dt>Visits</dt><dd>{number.format(visits)}</dd></div>
          <div className="traffic-panel"><dt>Page views</dt><dd>{number.format(views)}</dd></div>
          <div className="traffic-panel"><dt>Visits with activity in the last 5 minutes</dt><dd>{number.format(report.active ?? 0)}</dd></div>
        </dl>
        {!views && <p className="note">No traffic recorded in this period yet.</p>}
        <div className="traffic-grid">
          <Breakdown title="Countries" rows={report.countries ?? []} country />
          <Breakdown title="Traffic sources" rows={report.sources ?? []} />
          <Breakdown title="Popular pages" rows={report.pages ?? []} pages />
          <Breakdown title="Devices" rows={report.devices ?? []} />
          <Breakdown title="Browsers" rows={report.browsers ?? []} />
          <section className="traffic-panel">
          <h3>Daily activity</h3>
          <div className="table-wrap">
          <table className="table">
            <thead><tr><th scope="col">Date</th><th scope="col">Visits</th><th scope="col">Page views</th></tr></thead>
            <tbody>{recent.map(day => (
              <tr key={day.day}><th scope="row"><time dateTime={day.day}>{date.format(new Date(day.day))}</time></th><td>{number.format(day.visits)}</td><td>{number.format(day.views)}</td></tr>
            ))}</tbody>
          </table>
          </div>
          </section>
        </div>
        <p className="note">Countries are estimated from network addresses. Earlier visits have limited detail. Country data includes GeoLite2 data created by <a href="https://www.maxmind.com/">MaxMind</a>.</p>
      </>}
    </section>
  );
}
