import { Inbox } from 'lucide-react';

function EmptyState({
  icon: Icon = Inbox,
  eyebrow,
  title,
  description,
  action,
}) {
  return (
    <div className="empty-state" role="status">
      <div className="empty-state-icon" aria-hidden="true">
        <Icon size={22} strokeWidth={1.7} />
      </div>
      {eyebrow && <span className="empty-state-eyebrow">{eyebrow}</span>}
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action && <div className="empty-state-actions">{action}</div>}
    </div>
  );
}

export default EmptyState;
