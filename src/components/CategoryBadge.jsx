function CategoryBadge({ category }) {
  const safeKey = String(category || 'assignment').toLowerCase();
  return (
    <span className="category-badge">
      <span className={`category-dot category-dot-${safeKey}`} aria-hidden="true" />
      {category}
    </span>
  );
}

export default CategoryBadge;
