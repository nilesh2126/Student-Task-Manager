import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function StatCard({ label, value, helperText, variant = 'default', to }) {
  const variantClass =
    variant === 'dark'
      ? 'stat-card stat-card-dark'
      : variant === 'accent'
        ? 'stat-card stat-card-accent'
        : 'stat-card';

  const content = (
    <>
      <div className="stat-head">
        <span className="stat-label">{label}</span>
        {to && <ArrowRight size={13} className="stat-link-arrow" aria-hidden="true" />}
      </div>
      <div className="stat-value">{value}</div>
      {helperText && <div className="stat-helper">{helperText}</div>}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`${variantClass} is-interactive`}>
        {content}
      </Link>
    );
  }

  return <div className={variantClass}>{content}</div>;
}

export default StatCard;
