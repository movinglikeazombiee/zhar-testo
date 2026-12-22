import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Minus, Plus, Trash2, X } from 'lucide-react';
import type { Cart } from '../../hooks/useCart';
import { roundMoney } from '../../i18n/money';
import { MAX_QUANTITY } from '../../utils/cart';
import { useI18n } from '../../i18n/I18nContext';
import Modal from '../ui/Modal';
import CheckoutForm, { type Order, type OrderDraft } from './CheckoutForm';

type Step = 'cart' | 'checkout' | 'done';

interface CartDrawerProps {
  open: boolean;
  cart: Cart;
  onClose: () => void;
  onBrowse: () => void;
}

export default function CartDrawer({ open, cart, onClose, onBrowse }: CartDrawerProps) {
  const { t } = useI18n();
  const titles: Record<Step, string> = { cart: t.cart.title, checkout: t.cart.checkout, done: t.cart.accepted };
  const [step, setStep] = useState<Step>('cart');
  const [order, setOrder] = useState<Order | null>(null);
  const { lines, subtotal, freeFrom, delivery, total } = cart;
  const missing = roundMoney(freeFrom - subtotal);
  const title = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef(step);
  const draft = useRef<OrderDraft>({});

  // The focused button disappears when the step changes, so move focus to the heading.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    if (open) title.current?.focus();
  }, [step, open]);

  const close = () => {
    setStep('cart');
    onClose();
  };

  return (
    <Modal open={open} onClose={close} className="modal--right" labelledBy="cart-title">
      <div className="drawer__head">
        {step === 'checkout' && (
          <button type="button" className="icon-button" onClick={() => setStep('cart')} aria-label={t.cart.back}>
            <ArrowLeft aria-hidden="true" />
          </button>
        )}
        <h2 id="cart-title" ref={title} tabIndex={-1}>{titles[step]}</h2>
        <button type="button" className="icon-button" onClick={close} aria-label={t.cart.close}>
          <X aria-hidden="true" />
        </button>
      </div>

      {step === 'done' && order && (
        <div className="drawer__body empty" role="status">
          <p>
            {t.cart.thanks(order.name, order.number, t.price(order.total))}
          </p>
          <p className="muted">{t.cart.demo}</p>
          <button type="button" className="button" onClick={close}>
            {t.cart.ok}
          </button>
        </div>
      )}

      {step !== 'done' && lines.length === 0 && (
        <div className="drawer__body empty">
          <p>{t.cart.empty}</p>
          <button
            type="button"
            className="button"
            onClick={() => {
              close();
              requestAnimationFrame(onBrowse);
            }}
          >
            {t.cart.toMenu}
          </button>
        </div>
      )}

      {step === 'cart' && lines.length > 0 && (
        <>
          <div className="drawer__body">
            <div className="progress">
              <p>{missing > 0 ? t.cart.missing(t.price(missing)) : t.cart.free}</p>
              <progress max={freeFrom} value={Math.min(subtotal, freeFrom)} aria-label={t.cart.progress} />
            </div>
            <ul className="lines">
              {lines.map((line) => (
                <li key={line.key} className="line">
                  <img src={line.image} alt="" width="72" height="72" />
                  <div>
                    <h3>{line.name}</h3>
                    <p className="muted">{line.details}</p>
                    <div className="line__controls">
                      <div className="stepper">
                        <button
                          type="button"
                          aria-label={t.cart.less(line.name)}
                          aria-disabled={line.quantity <= 1}
                          onClick={() => line.quantity > 1 && cart.setQuantity(line.key, line.quantity - 1)}
                        >
                          <Minus size={16} aria-hidden="true" />
                        </button>
                        <output>{line.quantity}</output>
                        <button
                          type="button"
                          aria-label={t.cart.more(line.name)}
                          aria-disabled={line.quantity >= MAX_QUANTITY}
                          onClick={() => cart.setQuantity(line.key, line.quantity + 1)}
                        >
                          <Plus size={16} aria-hidden="true" />
                        </button>
                      </div>
                      <strong>{t.price(line.unitPrice * line.quantity)}</strong>
                      <button
                        type="button"
                        className="line__remove"
                        aria-label={t.cart.remove(line.name)}
                        onClick={() => {
                          title.current?.focus();
                          cart.setQuantity(line.key, 0);
                        }}
                      >
                        <Trash2 size={18} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="drawer__foot">
            <dl className="summary">
              <dt>{t.cart.items}</dt>
              <dd>{t.price(subtotal)}</dd>
              <dt>{t.cart.delivery}</dt>
              <dd>{delivery ? t.price(delivery) : t.cart.deliveryFree}</dd>
              <dt className="summary__total">{t.cart.total}</dt>
              <dd className="summary__total">{t.price(total)}</dd>
            </dl>
            <button type="button" className="button button--wide" onClick={() => setStep('checkout')}>
              {t.cart.order}
            </button>
          </div>
        </>
      )}

      {step === 'checkout' && lines.length > 0 && (
        <CheckoutForm
          draft={draft.current}
          subtotal={subtotal}
          delivery={delivery}
          onSubmit={(placed) => {
            setOrder(placed);
            setStep('done');
            draft.current = {};
            cart.clear();
          }}
        />
      )}
    </Modal>
  );
}
