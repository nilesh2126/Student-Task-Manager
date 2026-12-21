import { useState } from 'react';
import { AlertCircle, Flag } from 'lucide-react';
import { TASK_CATEGORIES, TASK_PRIORITIES } from '../data/sampleTasks';
import { isValidISODate } from '../utils/taskHelpers';

const TITLE_MAX = 120;
const DESCRIPTION_MAX = 500;
const NOTES_MAX = 1000;

function validateValues({ title, description, dueDate, category, priority, notes }) {
  const errors = {};
  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    errors.title = 'Task title is required.';
  } else if (trimmedTitle.length < 3) {
    errors.title = 'Title must be at least 3 characters.';
  } else if (trimmedTitle.length > TITLE_MAX) {
    errors.title = `Title cannot exceed ${TITLE_MAX} characters.`;
  }

  if (description.trim().length > DESCRIPTION_MAX) {
    errors.description = `Description cannot exceed ${DESCRIPTION_MAX} characters.`;
  }

  if (!dueDate) {
    errors.dueDate = 'Please select a due date.';
  } else if (!isValidISODate(dueDate)) {
    errors.dueDate = 'Please provide a valid date (YYYY-MM-DD).';
  }

  if (!category || !TASK_CATEGORIES.includes(category)) {
    errors.category = 'Please choose a valid category.';
  }

  if (!priority || !TASK_PRIORITIES.includes(priority)) {
    errors.priority = 'Please choose a valid priority level.';
  }

  if (notes.trim().length > NOTES_MAX) {
    errors.notes = `Notes cannot exceed ${NOTES_MAX} characters.`;
  }

  return errors;
}

function TaskForm({
  initialValues,
  submitLabel = 'Save Task',
  onSubmit,
  onCancel,
  cancelLabel = 'Cancel',
}) {
  const [title, setTitle] = useState(initialValues?.title || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [dueDate, setDueDate] = useState(initialValues?.dueDate || '');
  const [category, setCategory] = useState(initialValues?.category || TASK_CATEGORIES[0]);
  const [priority, setPriority] = useState(
    initialValues?.priority && TASK_PRIORITIES.includes(initialValues.priority)
      ? initialValues.priority
      : 'Medium'
  );
  const [notes, setNotes] = useState(initialValues?.notes || '');
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const runLiveValidation = (nextValues) => {
    if (!hasSubmitted) return;
    setErrors(validateValues(nextValues));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setHasSubmitted(true);

    const currentValues = { title, description, dueDate, category, priority, notes };
    const nextErrors = validateValues(currentValues);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (typeof onSubmit === 'function') {
      onSubmit({
        title: title.trim(),
        description: description.trim(),
        dueDate: dueDate.trim(),
        category,
        priority,
        notes: notes.trim(),
      });
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <div className="form-label-row">
          <label htmlFor="task-title" className="form-label">
            Task Title <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <span className="char-count">
            {title.length}/{TITLE_MAX}
          </span>
        </div>
        <input
          id="task-title"
          type="text"
          className={`form-input${errors.title ? ' is-invalid' : ''}`}
          value={title}
          maxLength={TITLE_MAX + 10}
          onChange={(e) => {
            const val = e.target.value;
            setTitle(val);
            runLiveValidation({ title: val, description, dueDate, category, priority, notes });
          }}
          placeholder="e.g., Operating Systems Lab Report #5"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'task-title-error' : undefined}
        />
        {errors.title && (
          <span id="task-title-error" className="field-error" role="alert">
            <AlertCircle size={13} />
            {errors.title}
          </span>
        )}
      </div>

      <div className="form-group">
        <div className="form-label-row">
          <label htmlFor="task-description" className="form-label">
            Description <span className="optional-mark">(Optional)</span>
          </label>
          <span className="char-count">
            {description.length}/{DESCRIPTION_MAX}
          </span>
        </div>
        <textarea
          id="task-description"
          rows="3"
          className={`form-textarea${errors.description ? ' is-invalid' : ''}`}
          value={description}
          onChange={(e) => {
            const val = e.target.value;
            setDescription(val);
            runLiveValidation({ title, description: val, dueDate, category, priority, notes });
          }}
          placeholder="Outline deliverables, rubric goals, or key chapters to cover..."
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'task-description-error' : undefined}
        />
        {errors.description && (
          <span id="task-description-error" className="field-error" role="alert">
            <AlertCircle size={13} />
            {errors.description}
          </span>
        )}
      </div>

      <div className="form-row-2">
        <div className="form-group">
          <label htmlFor="task-due-date" className="form-label">
            Due Date <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <input
            id="task-due-date"
            type="date"
            className={`form-input${errors.dueDate ? ' is-invalid' : ''}`}
            value={dueDate}
            onChange={(e) => {
              const val = e.target.value;
              setDueDate(val);
              runLiveValidation({ title, description, dueDate: val, category, priority, notes });
            }}
            aria-invalid={Boolean(errors.dueDate)}
            aria-describedby={errors.dueDate ? 'task-due-date-error' : undefined}
          />
          {errors.dueDate && (
            <span id="task-due-date-error" className="field-error" role="alert">
              <AlertCircle size={13} />
              {errors.dueDate}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="task-category-select" className="form-label">
            Category <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <select
            id="task-category-select"
            className={`form-select${errors.category ? ' is-invalid' : ''}`}
            value={category}
            onChange={(e) => {
              const val = e.target.value;
              setCategory(val);
              runLiveValidation({ title, description, dueDate, category: val, priority, notes });
            }}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'task-category-error' : undefined}
          >
            {TASK_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <span id="task-category-error" className="field-error" role="alert">
              <AlertCircle size={13} />
              {errors.category}
            </span>
          )}
        </div>
      </div>

      <div className="form-group">
        <span className="form-label" id="priority-group-label">
          Priority Level <span className="required-mark" aria-hidden="true">*</span>
        </span>
        <div
          className="priority-selector"
          role="group"
          aria-labelledby="priority-group-label"
        >
          {TASK_PRIORITIES.map((level) => {
            const isSelected = priority === level;
            const key = level.toLowerCase();
            return (
              <button
                key={level}
                type="button"
                className={`priority-option priority-opt-${key}${isSelected ? ' is-selected' : ''}`}
                onClick={() => {
                  setPriority(level);
                  runLiveValidation({ title, description, dueDate, category, priority: level, notes });
                }}
                aria-pressed={isSelected}
              >
                <Flag size={13} strokeWidth={2.2} aria-hidden="true" />
                {level}
              </button>
            );
          })}
        </div>
        {errors.priority && (
          <span className="field-error" role="alert">
            <AlertCircle size={13} />
            {errors.priority}
          </span>
        )}
      </div>

      <div className="form-group">
        <span className="form-label" id="quick-category-label">
          Quick Select Category
        </span>
        <div className="category-selector" role="group" aria-labelledby="quick-category-label">
          {TASK_CATEGORIES.map((cat) => {
            const isSelected = category === cat;
            return (
              <button
                key={cat}
                type="button"
                className={`category-option${isSelected ? ' is-selected' : ''}`}
                onClick={() => {
                  setCategory(cat);
                  runLiveValidation({ title, description, dueDate, category: cat, priority, notes });
                }}
                aria-pressed={isSelected}
              >
                <span
                  className={`category-dot category-dot-${cat.toLowerCase()}`}
                  aria-hidden="true"
                />
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="form-group">
        <div className="form-label-row">
          <label htmlFor="task-notes" className="form-label">
            Notes <span className="optional-mark">(Optional)</span>
          </label>
          <span className="char-count">
            {notes.length}/{NOTES_MAX}
          </span>
        </div>
        <textarea
          id="task-notes"
          rows="3"
          className={`form-textarea${errors.notes ? ' is-invalid' : ''}`}
          value={notes}
          onChange={(e) => {
            const val = e.target.value;
            setNotes(val);
            runLiveValidation({ title, description, dueDate, category, priority, notes: val });
          }}
          placeholder="Reference links, textbook sections, instructor reminders..."
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? 'task-notes-error' : undefined}
        />
        {errors.notes && (
          <span id="task-notes-error" className="field-error" role="alert">
            <AlertCircle size={13} />
            {errors.notes}
          </span>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            {cancelLabel}
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
