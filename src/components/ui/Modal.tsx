import { useEffect, useRef, type ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  className?: string;
  labelledBy: string;
  children: ReactNode;
}

/** Native <dialog>: focus trapping, Escape and the inert page come from the browser. */
export default function Modal({ open, onClose, className = '', labelledBy, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);

  const isOutside = ({ clientX, clientY }: { clientX: number; clientY: number }) => {
    const box = ref.current?.getBoundingClientRect();
    return !!box && (clientX < box.left || clientX > box.right || clientY < box.top || clientY > box.bottom);
  };

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === ref.current && isOutside(event);
      }}
      onClick={(event) => {
        // Selecting text and releasing outside the panel must not close it.
        if (pressedBackdrop.current && event.target === ref.current && isOutside(event)) onClose();
        pressedBackdrop.current = false;
      }}
    >
      {open && children}
    </dialog>
  );
}
