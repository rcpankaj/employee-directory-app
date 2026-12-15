import { useEffect, useRef } from 'react';
import Button from './Button';

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

// A pop-up that asks "are you sure?". Render it only when it should be shown.
// The native <dialog> element gives us focus handling and the Escape key for free.
function ConfirmDialog({
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  // useRef gives us the real <dialog> element, so we can call the browser's showModal()
  const dialogRef = useRef<HTMLDialogElement>(null);

  // showModal() opens the dialog on top of the page and darkens the background
  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onCancel}
      className="w-full max-w-md rounded-2xl border border-olive-card bg-white p-6 text-ink backdrop:bg-ink-header/60 dark:border-night-line dark:bg-night-card dark:text-mist"
    >
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <p className="mt-2 text-olive dark:text-mist-muted">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;
