import { useState, type FormEvent } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { roundMoney } from '../../i18n/money';

export interface Order {
  number: number;
  name: string;
  total: number;
}

/** Lives in the drawer so that going back to the cart does not erase the input. */
export type OrderDraft = Partial<Record<'name' | 'phone' | 'address' | 'comment' | 'method', string>>;

type Field = 'name' | 'phone' | 'address';
/** Flags, not texts, so that messages follow the chosen language. */
type Errors = Partial<Record<Field, boolean>>;

interface CheckoutFormProps {
  draft: OrderDraft;
  subtotal: number;
  delivery: number;
  onSubmit: (order: Order) => void;
}

export default function CheckoutForm({ draft, subtotal, delivery, onSubmit }: CheckoutFormProps) {
  const { t } = useI18n();
  const [method, setMethod] = useState<'delivery' | 'pickup'>(draft.method === 'pickup' ? 'pickup' : 'delivery');
  const [errors, setErrors] = useState<Errors>({});
  const total = roundMoney(subtotal + (method === 'delivery' ? delivery : 0));

  // There is no server: a real shop must validate all of this again on the backend.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (field: string) => String(data.get(field) ?? '').trim();

    const found: Errors = {};
    if (read('name').length < 2) found.name = true;
    if (read('phone').replace(/\D/g, '').length < 9) found.phone = true;
    if (method === 'delivery' && read('address').length < 5) found.address = true;
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    onSubmit({ number: Math.floor(1000 + Math.random() * 9000), name: read('name'), total });
  };

  const field = (name: Field, label: string, type: string, autoComplete: string) => (
    <label className="field">
      <span>{label}</span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        defaultValue={draft[name]}
        onChange={(event) => {
          draft[name] = event.target.value;
        }}
        maxLength={120}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
      />
      {errors[name] && (
        <small id={`${name}-error`} className="field__error">
          {t.checkout.errors[name]}
        </small>
      )}
    </label>
  );

  return (
    <form className="checkout" onSubmit={handleSubmit} noValidate>
      <div className="drawer__body">
        <fieldset className="choice">
          <legend>{t.checkout.method}</legend>
          {(['delivery', 'pickup'] as const).map((value) => (
            <label key={value} className="chip">
              <input type="radio" name="method" checked={method === value} onChange={() => {
                draft.method = value;
                setMethod(value);
              }}
              />
              <span>{t.checkout[value]}</span>
            </label>
          ))}
        </fieldset>
        {field('name', t.checkout.name, 'text', 'name')}
        {field('phone', t.checkout.phone, 'tel', 'tel')}
        {method === 'delivery' && field('address', t.checkout.address, 'text', 'street-address')}
        <label className="field">
          <span>{t.checkout.comment}</span>
          <textarea
            name="comment"
            rows={3}
            maxLength={300}
            defaultValue={draft.comment}
            onChange={(event) => {
              draft.comment = event.target.value;
            }}
          />
        </label>
      </div>
      <div className="drawer__foot">
        <button type="submit" className="button button--wide">
          {t.checkout.submit(t.price(total))}
        </button>
      </div>
    </form>
  );
}
