import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';

interface ToastMessage {
  id: number;
  text: string;
}

export function useToast() {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const showToast = useCallback((text: string) => setToast({ id: Date.now(), text }), []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  return { toast, showToast };
}

export default function Toast({ toast }: { toast: ToastMessage | null }) {
  return (
    <div className="toast-region" role="status">
      {toast && (
        <p className="toast" key={toast.id}>
          <Check size={18} aria-hidden="true" />
          {toast.text}
        </p>
      )}
    </div>
  );
}
