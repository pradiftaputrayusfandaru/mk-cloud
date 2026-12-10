export default function StatCard({ label, value, variant }) {
  return (
    <div className={`stat-card stat-${variant}`}>
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </div>
  );
}
