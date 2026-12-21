import TaskCard from './TaskCard';
import EmptyState from './EmptyState';

function TaskList({
  tasks,
  title,
  emptyState,
  showReopenLabel = false,
  hideRoutinePending = false,
}) {
  return (
    <section className="task-list-section">
      {title && <h2 className="task-list-heading">{title}</h2>}

      {tasks.length === 0 ? (
        emptyState || (
          <EmptyState
            title="No tasks yet"
            description="Create your first academic task to start tracking deadlines and progress."
          />
        )
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              showReopenLabel={showReopenLabel}
              hideRoutinePending={hideRoutinePending}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;
