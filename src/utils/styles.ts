// Class names used by more than one component, so the look is written in one place.

// A text input or dropdown (TextField, SearchBar, DepartmentFilter)
export const INPUT_CLASSES =
  'block w-full rounded-[10px] border border-olive-field bg-white px-3 py-2.5 text-sm text-ink placeholder:text-olive-soft focus:outline-none focus:ring-2 focus:ring-brand dark:border-night-field dark:bg-night-input dark:text-mist dark:placeholder:text-mist-muted dark:focus:ring-lime';

// A white card (employee cards, details, form)
export const CARD_CLASSES =
  'rounded-2xl border border-olive-card bg-white dark:border-night-line dark:bg-night-card';

// The small uppercase line above a page title, for example "PEOPLE AND CULTURE"
export const EYEBROW_CLASSES =
  'text-[11px] font-semibold uppercase tracking-[0.12em] text-olive-accent dark:text-lime';

// Button looks, shared by Button (a <button>) and ButtonLink (a link that looks like a button)
export type ButtonVariant = 'primary' | 'secondary' | 'danger';

export const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2 rounded-[11px] px-5 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-night';

export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-cream hover:bg-brand-dark focus:ring-brand dark:bg-lime dark:text-ink dark:hover:bg-lime/90 dark:focus:ring-lime',
  secondary:
    'border border-olive-field bg-white font-medium text-ink hover:bg-cream focus:ring-brand dark:border-night-field dark:bg-night-card dark:text-mist dark:hover:bg-night-input dark:focus:ring-lime',
  danger:
    'border border-red-200 bg-red-50 font-medium text-red-700 hover:bg-red-100 focus:ring-red-600 dark:border-red-900 dark:bg-red-950 dark:text-red-300 dark:hover:bg-red-900',
};
