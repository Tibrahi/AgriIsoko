export default function DashboardLoading() {
  return (
    <div className="dashboard-content" aria-busy="true" aria-live="polite">
      <div className="page-heading">
        <div>
          <p className="eyebrow">RWANDA • AGRICULTURE INTELLIGENCE</p>
          <h1>Loading workspace…</h1>
          <p className="subtitle">Preparing your latest verified records.</p>
        </div>
      </div>
      <section className="metrics-grid" aria-label="Loading agriculture indicators">
        {[0, 1, 2, 3].map((item) => (
          <article className="metric-card glass-panel" key={item}>
            <div className="metric-icon green" />
            <div className="metric-label">Loading</div>
            <div className="metric-value">—</div>
            <div className="metric-note">Fetching workspace data</div>
          </article>
        ))}
      </section>
    </div>
  );
}
