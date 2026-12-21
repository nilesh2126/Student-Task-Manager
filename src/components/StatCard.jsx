function StatCard({ label, value, helperText, variant = 'default' }) {
  const variantClass =
    variant === 'dark'
      ? 'stat-card stat-card-dark'
      : variant === 'accent'
        ? 'stat-card stat-card-accent'
        : 'stat-card';

  return (
    <div className={variantClass}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {helperText && <div className="stat-helper">{helperText}</div>}
    </div>
  );
}

export default StatCard;
