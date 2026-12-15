interface EmptyStateProps {
  title: string;
  description?: string;
}

// Shown when there is nothing to list.
function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-olive-field bg-white/60 p-10 text-center dark:border-night-field dark:bg-night-card/60">
      <p className="font-display text-lg font-semibold text-ink dark:text-mist">
        {title}
      </p>
      {description && (
        <p className="mt-1 text-olive dark:text-mist-muted">{description}</p>
      )}
    </div>
  );
}

export default EmptyState;
