// Three colour sets for the badges (each has a dark-mode pair).
const BADGE_COLORS = [
  'bg-badge-sand text-badge-sand-text dark:bg-badge-sand-dark dark:text-badge-sand-dark-text',
  'bg-badge-leaf text-badge-leaf-text dark:bg-badge-leaf-dark dark:text-badge-leaf-dark-text',
  'bg-badge-plum text-badge-plum-text dark:bg-badge-plum-dark dark:text-badge-plum-dark-text',
];

// The same department name always gets the same colour: add up its letter codes,
// then use "% 3" (the remainder after dividing by 3) to pick one of the three sets.
function colorFor(department: string) {
  const total = [...department].reduce(
    (sum, letter) => sum + letter.charCodeAt(0),
    0,
  );
  return BADGE_COLORS[total % BADGE_COLORS.length];
}

interface DepartmentBadgeProps {
  department: string;
}

// A small coloured pill with the department name.
function DepartmentBadge({ department }: DepartmentBadgeProps) {
  return (
    <span
      className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${colorFor(department)}`}
    >
      {department}
    </span>
  );
}

export default DepartmentBadge;
