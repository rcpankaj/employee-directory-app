interface EmptyStateProps {
  title: string;
  description?: string;
}

// Shown when there is nothing to list.
function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center dark:border-gray-600">
      <p className="text-lg font-medium text-gray-900 dark:text-gray-100">
        {title}
      </p>
      {description && (
        <p className="mt-1 text-gray-600 dark:text-gray-400">{description}</p>
      )}
    </div>
  );
}

export default EmptyState;
