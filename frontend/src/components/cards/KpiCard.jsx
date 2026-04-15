export default function KpiCard({ label, value, suffix = '', accent = 'cyan' }) {
  return (
    <div className={`kpi-card accent-${accent}`}>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">
        {value}
        <span>{suffix}</span>
      </div>
    </div>
  );
}
