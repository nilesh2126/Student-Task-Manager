import { Flag } from 'lucide-react';

function PriorityBadge({ priority = 'Medium' }) {
  const safePriority =
    priority === 'High' || priority === 'Low' ? priority : 'Medium';
  const key = safePriority.toLowerCase();

  return (
    <span className={`priority-badge priority-${key}`} title={`${safePriority} priority`}>
      <Flag size={11} strokeWidth={2.2} aria-hidden="true" />
      {safePriority}
    </span>
  );
}

export default PriorityBadge;
