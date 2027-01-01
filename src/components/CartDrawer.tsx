import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import type { OrderConfirmation, ShippingDetails } from '../types/store';
import { ProductMedia } from './ProductMedia';

type CheckoutStep = 'bag' | 'shipping' | 'payment' | 'confirmation';

const INITIAL_SHIPPING: ShippingDetails = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  country: 'United States',
};

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    promoCode,
    promoLabel,
    applyPromoCode,
    removePromoCode,
    subtotal,
    discount,
    shippingCost,
    total,
    amountToFreeShipping,
  } = useStore();

  const [step, setStep] = useState<CheckoutStep>('bag');
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [shipping, setShipping] = useState<ShippingDetails>(INITIAL_SHIPPING);
  const [shippingErrors, setShippingErrors] = useState<Partial<Record<keyof ShippingDetails, string>>>({});
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [cardLastFour, setCardLastFour] = useState('4242');
  const [cardError, setCardError] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleClose = () => {
    setCartOpen(false);
    if (step === 'confirmation') {
      window.setTimeout(() => {
        setStep('bag');
        setConfirmation(null);
      }, 260);
    }
  };

  if (!isCartOpen) return null;

  const cartLines = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant = product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];
      return { ...item, product, variant };
    })
    .filter((line): line is NonNullable<typeof line> => line !== null);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  const validateShipping = () => {
    const errors: Partial<Record<keyof ShippingDetails, string>> = {};
    if (!shipping.fullName.trim()) errors.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
    if (!shipping.address.trim()) errors.address = 'Street address is required.';
    if (!shipping.city.trim()) errors.city = 'City is required.';
    if (!shipping.postalCode.trim()) errors.postalCode = 'Postal code is required.';
    setShippingErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleContinueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateShipping()) setStep('payment');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 12) {
        setCardError('Enter a valid simulated card number (at least 12 digits).');
        return;
      }
      if (!cardExpiry.trim() || !cardCvc.trim()) {
        setCardError('Complete expiry date and security code to proceed.');
        return;
      }
      setCardLastFour(digits.slice(-4));
    }
    setCardError('');

    const orderNum = `NST-${Math.floor(10000 + Math.random() * 89999)}`;
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 5);

    const newConfirmation: OrderConfirmation = {
      orderNumber: orderNum,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      items: cartLines.map((line) => ({
        name: line.product.name,
        variantName: line.variant.name,
        quantity: line.quantity,
        unitPrice: line.product.price,
      })),
      subtotal,
      discount,
      promoCode,
      shippingCost,
      total,
      paymentMethod,
      shipping: { ...shipping },
      estimatedDelivery: deliveryDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
    };

    setConfirmation(newConfirmation);
    clearCart();
    setPromoFeedback(null);
    setStep('confirmation');
  };

  const freeShippingProgress = Math.min(
    100,
    ((FREE_SHIPPING_THRESHOLD - amountToFreeShipping) / FREE_SHIPPING_THRESHOLD) * 100
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1E1C]/40 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and checkout"
      onClick={handleClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#F8F6F1] border-l border-[#E6E1D6] shadow-2xl flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 h-16 border-b border-[#E6E1D6] flex items-center justify-between bg-[#FFFFFF] shrink-0">
          <div className="flex items-center gap-2.5">
            {(step === 'shipping' || step === 'payment') && (
              <button
                type="button"
                onClick={() => setStep(step === 'payment' ? 'shipping' : 'bag')}
                className="p-1.5 -ml-1.5 text-[#6E6A63] hover:text-[#1F1E1C] transition-colors"
                aria-label="Back to previous step"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-serif text-[21px] text-[#1F1E1C]">
              {step === 'bag' && 'Your Bag'}
              {step === 'shipping' && 'Shipping Details'}
              {step === 'payment' && 'Payment & Review'}
              {step === 'confirmation' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-2 -mr-2 text-[#6E6A63] hover:text-[#1F1E1C] transition-colors"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step indicator for checkout steps */}
        {(step === 'shipping' || step === 'payment') && (
          <div className="px-6 py-2.5 bg-[#EFECE4] border-b border-[#E6E1D6] flex items-center gap-3 text-[12px] text-[#6E6A63] shrink-0">
            <span className="text-[#4A5D4E] font-medium">1. Bag</span>
            <span aria-hidden="true">/</span>
            <span className={step === 'shipping' ? 'text-[#1F1E1C] font-semibold' : 'text-[#4A5D4E] font-medium'}>
              2. Shipping
            </span>
            <span aria-hidden="true">/</span>
            <span className={step === 'payment' ? 'text-[#1F1E1C] font-semibold' : ''}>
              3. Payment
            </span>
          </div>
        )}

        {/* STEP 1: BAG */}
        {step === 'bag' && (
          <>
            {cartLines.length > 0 && (
              <div className="px-6 py-3 bg-[#EFECE4] border-b border-[#E6E1D6] shrink-0">
                <p className="text-[12px] text-[#1F1E1C] tabular-nums">
                  {amountToFreeShipping > 0
                    ? `Add $${amountToFreeShipping.toFixed(0)} more for complimentary shipping`
                    : 'Complimentary shipping unlocked'}
                </p>
                <div className="mt-2 h-1 w-full bg-[#DCD5C7] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#4A5D4E] transition-all duration-300"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cartLines.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-[#B08968] mb-4" strokeWidth={1.25} />
                  <h3 className="font-serif text-[22px] text-[#1F1E1C]">Your bag is empty</h3>
                  <p className="mt-2 text-[14px] text-[#6E6A63] max-w-xs">
                    Explore lighting, stoneware, and workspace pieces designed to bring quiet order home.
                  </p>
                  <Link
                    to="/shop"
                    onClick={handleClose}
                    className="mt-6 h-10 px-6 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[13px] font-medium rounded-sm inline-flex items-center transition-colors"
                  >
                    Browse Catalog
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E6E1D6]">
                  {cartLines.map(({ product, variant, quantity }) => (
                    <li key={`${product.id}-${variant.id}`} className="py-4 flex gap-4">
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={handleClose}
                        className="w-24 h-20 rounded-sm overflow-hidden bg-[#EFECE4] shrink-0 border border-[#E6E1D6]"
                      >
                        <ProductMedia product={product} variant={variant} />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={handleClose}
                            className="font-serif text-[16px] leading-snug text-[#1F1E1C] hover:text-[#4A5D4E] truncate"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id, variant.id)}
                            aria-label={`Remove ${product.name}`}
                            className="p-1 text-[#6E6A63] hover:text-[#8E3B2E] transition-colors shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="text-[12px] text-[#6E6A63] mt-0.5 flex items-center gap-1.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-[#D5CEC0]"
                            style={{ backgroundColor: variant.hex }}
                          />
                          <span>{variant.name}</span>
                        </p>

                        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-[#E6E1D6] rounded-sm h-8 bg-[#FFFFFF]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, variant.id, quantity - 1)}
                              className="w-7 h-full flex items-center justify-center text-[#1F1E1C] hover:text-[#4A5D4E]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-[13px] font-medium tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, variant.id, quantity + 1)}
                              className="w-7 h-full flex items-center justify-center text-[#1F1E1C] hover:text-[#4A5D4E]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-[14px] font-semibold text-[#1F1E1C] tabular-nums">
                            ${(product.price * quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartLines.length > 0 && (
              <div className="px-6 py-5 bg-[#FFFFFF] border-t border-[#E6E1D6] space-y-4 shrink-0">
                {/* Promo code form */}
                <div>
                  {promoCode ? (
                    <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#4A5D4E]/8 border border-[#4A5D4E]/25 rounded-sm text-[12px]">
                      <span className="inline-flex items-center gap-1.5 text-[#4A5D4E] font-medium">
                        <Tag className="w-3.5 h-3.5" />
                        {promoCode} · {promoLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          removePromoCode();
                          setPromoFeedback(null);
                        }}
                        className="text-[#6E6A63] hover:text-[#1F1E1C]"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handlePromoSubmit} className="flex gap-2">
                      <label htmlFor="promo-code" className="sr-only">Promo code</label>
                      <input
                        id="promo-code"
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (try NESTORA10)"
                        className="flex-1 h-9 px-3 text-[12px] bg-[#F8F6F1] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] placeholder:text-[#6E6A63]/75 focus:outline-none focus:border-[#4A5D4E] uppercase"
                      />
                      <button
                        type="submit"
                        className="h-9 px-4 border border-[#E6E1D6] hover:border-[#1F1E1C] text-[12px] font-medium text-[#1F1E1C] rounded-sm transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                  {promoFeedback && !promoCode && (
                    <p
                      className={`mt-1.5 text-[12px] ${
                        promoFeedback.ok ? 'text-[#4A5D4E]' : 'text-[#8E3B2E]'
                      }`}
                    >
                      {promoFeedback.message}
                    </p>
                  )}
                </div>

                {/* Totals */}
                <dl className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between text-[#6E6A63]">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums text-[#1F1E1C]">${subtotal.toFixed(2)}</dd>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#4A5D4E]">
                      <dt>Discount ({promoCode})</dt>
                      <dd className="tabular-nums">&minus;${discount.toFixed(2)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#6E6A63]">
                    <dt>Shipping</dt>
                    <dd className="tabular-nums text-[#1F1E1C]">
                      {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
                    </dd>
                  </div>
                  <div className="flex justify-between pt-2.5 mt-2.5 border-t border-[#E6E1D6] text-[15px] font-semibold text-[#1F1E1C]">
                    <dt>Total</dt>
                    <dd className="tabular-nums">${total.toFixed(2)}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setStep('shipping')}
                  className="w-full h-11 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[14px] font-medium rounded-sm transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* STEP 2: SHIPPING */}
        {step === 'shipping' && (
          <form onSubmit={handleContinueToPayment} noValidate className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
              <p className="text-[13px] text-[#6E6A63]">
                Simulated storefront checkout — no real payment or personal data leaves your browser.
              </p>

              {(
                [
                  { key: 'fullName', label: 'Full Name', placeholder: 'Maya Lin', type: 'text' },
                  { key: 'email', label: 'Email Address', placeholder: 'maya@example.com', type: 'email' },
                  { key: 'address', label: 'Street Address', placeholder: '418 Alder Street', type: 'text' },
                ] as const
              ).map((field) => (
                <div key={field.key}>
                  <label htmlFor={`ship-${field.key}`} className="block text-[12px] font-medium text-[#1F1E1C] mb-1.5">
                    {field.label}
                  </label>
                  <input
                    id={`ship-${field.key}`}
                    type={field.type}
                    value={shipping[field.key]}
                    onChange={(e) => {
                      setShipping((prev) => ({ ...prev, [field.key]: e.target.value }));
                      if (shippingErrors[field.key]) {
                        setShippingErrors((prev) => ({ ...prev, [field.key]: undefined }));
                      }
                    }}
                    placeholder={field.placeholder}
                    className="w-full h-10 px-3 text-[13px] bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] focus:outline-none focus:border-[#4A5D4E]"
                  />
                  {shippingErrors[field.key] && (
                    <p className="mt-1 text-[12px] text-[#8E3B2E]">{shippingErrors[field.key]}</p>
                  )}
                </div>
              ))}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ship-city" className="block text-[12px] font-medium text-[#1F1E1C] mb-1.5">
                    City
                  </label>
                  <input
                    id="ship-city"
                    type="text"
                    value={shipping.city}
                    onChange={(e) => {
                      setShipping((prev) => ({ ...prev, city: e.target.value }));
                      if (shippingErrors.city) setShippingErrors((prev) => ({ ...prev, city: undefined }));
                    }}
                    placeholder="Portland"
                    className="w-full h-10 px-3 text-[13px] bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] focus:outline-none focus:border-[#4A5D4E]"
                  />
                  {shippingErrors.city && <p className="mt-1 text-[12px] text-[#8E3B2E]">{shippingErrors.city}</p>}
                </div>
                <div>
                  <label htmlFor="ship-postal" className="block text-[12px] font-medium text-[#1F1E1C] mb-1.5">
                    Postal Code
                  </label>
                  <input
                    id="ship-postal"
                    type="text"
                    value={shipping.postalCode}
                    onChange={(e) => {
                      setShipping((prev) => ({ ...prev, postalCode: e.target.value }));
                      if (shippingErrors.postalCode) {
                        setShippingErrors((prev) => ({ ...prev, postalCode: undefined }));
                      }
                    }}
                    placeholder="97205"
                    className="w-full h-10 px-3 text-[13px] bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] focus:outline-none focus:border-[#4A5D4E]"
                  />
                  {shippingErrors.postalCode && (
                    <p className="mt-1 text-[12px] text-[#8E3B2E]">{shippingErrors.postalCode}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="ship-country" className="block text-[12px] font-medium text-[#1F1E1C] mb-1.5">
                  Country
                </label>
                <select
                  id="ship-country"
                  value={shipping.country}
                  onChange={(e) => setShipping((prev) => ({ ...prev, country: e.target.value }))}
                  className="w-full h-10 px-3 text-[13px] bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] focus:outline-none focus:border-[#4A5D4E]"
                >
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                  <option>Denmark</option>
                  <option>Japan</option>
                  <option>Australia</option>
                </select>
              </div>
            </div>

            <div className="px-6 py-5 bg-[#FFFFFF] border-t border-[#E6E1D6] shrink-0">
              <div className="flex justify-between text-[14px] font-semibold text-[#1F1E1C] mb-4">
                <span>Order Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
              <button
                type="submit"
                className="w-full h-11 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[14px] font-medium rounded-sm transition-colors"
              >
                Continue to Payment
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: PAYMENT */}
        {step === 'payment' && (
          <form onSubmit={handlePlaceOrder} noValidate className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              <div className="space-y-2.5">
                <p className="text-[12px] font-medium text-[#1F1E1C]">Payment Method</p>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`w-full p-3.5 text-left rounded-sm border flex items-center gap-3 transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-[#4A5D4E] bg-[#FFFFFF]'
                      : 'border-[#E6E1D6] bg-transparent hover:bg-[#FFFFFF]/60'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-[#4A5D4E] shrink-0" />
                  <div>
                    <p className="text-[13px] font-medium text-[#1F1E1C]">Credit or Debit Card (Simulated)</p>
                    <p className="text-[12px] text-[#6E6A63]">No real charge is processed.</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`w-full p-3.5 text-left rounded-sm border flex items-center gap-3 transition-colors ${
                    paymentMethod === 'cod'
                      ? 'border-[#4A5D4E] bg-[#FFFFFF]'
                      : 'border-[#E6E1D6] bg-transparent hover:bg-[#FFFFFF]/60'
                  }`}
                >
                  <Truck className="w-4 h-4 text-[#4A5D4E] shrink-0" />
                  <div>
                    <p className="text-[13px] font-medium text-[#1F1E1C]">Cash on Delivery</p>
                    <p className="text-[12px] text-[#6E6A63]">Pay when your parcel arrives at your door.</p>
                  </div>
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="p-4 bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm space-y-3">
                  <div>
                    <label htmlFor="card-num" className="block text-[12px] font-medium text-[#1F1E1C] mb-1">
                      Card Number
                    </label>
                    <input
                      id="card-num"
                      type="text"
                      value={cardNumber}
                      onChange={(e) => {
                        setCardNumber(e.target.value);
                        if (cardError) setCardError('');
                      }}
                      placeholder="4242 4242 4242 4242"
                      className="w-full h-10 px-3 text-[13px] bg-[#F8F6F1] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] tabular-nums focus:outline-none focus:border-[#4A5D4E]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="card-exp" className="block text-[12px] font-medium text-[#1F1E1C] mb-1">
                        Expiry
                      </label>
                      <input
                        id="card-exp"
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => {
                          setCardExpiry(e.target.value);
                          if (cardError) setCardError('');
                        }}
                        placeholder="08 / 29"
                        className="w-full h-10 px-3 text-[13px] bg-[#F8F6F1] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] tabular-nums focus:outline-none focus:border-[#4A5D4E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="card-cvc" className="block text-[12px] font-medium text-[#1F1E1C] mb-1">
                        CVC
                      </label>
                      <input
                        id="card-cvc"
                        type="text"
                        value={cardCvc}
                        onChange={(e) => {
                          setCardCvc(e.target.value);
                          if (cardError) setCardError('');
                        }}
                        placeholder="424"
                        className="w-full h-10 px-3 text-[13px] bg-[#F8F6F1] border border-[#E6E1D6] rounded-sm text-[#1F1E1C] tabular-nums focus:outline-none focus:border-[#4A5D4E]"
                      />
                    </div>
                  </div>
                  {cardError && <p className="text-[12px] text-[#8E3B2E]">{cardError}</p>}
                </div>
              )}

              {/* Compact Order Summary */}
              <div className="pt-4 border-t border-[#E6E1D6] space-y-2 text-[13px]">
                <p className="font-medium text-[#1F1E1C] mb-2">Summary</p>
                {cartLines.map(({ product, variant, quantity }) => (
                  <div key={`${product.id}-${variant.id}`} className="flex justify-between text-[#6E6A63]">
                    <span className="truncate pr-2">
                      {quantity} × {product.name} ({variant.name})
                    </span>
                    <span className="tabular-nums shrink-0">${(product.price * quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-[#6E6A63] pt-2 border-t border-[#E6E1D6]">
                  <span>Shipping to {shipping.city || 'address'}</span>
                  <span className="tabular-nums">{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#4A5D4E]">
                    <span>Promo ({promoCode})</span>
                    <span className="tabular-nums">&minus;${discount.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="px-6 py-5 bg-[#FFFFFF] border-t border-[#E6E1D6] shrink-0">
              <div className="flex justify-between text-[15px] font-semibold text-[#1F1E1C] mb-4">
                <span>Total Due</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
              <button
                type="submit"
                className="w-full h-11 bg-[#4A5D4E] hover:bg-[#3B4B3E] text-[#FFFFFF] text-[14px] font-medium rounded-sm transition-colors"
              >
                Place Order · ${total.toFixed(2)}
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: CONFIRMATION */}
        {step === 'confirmation' && confirmation && (
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col">
            <div className="text-center pb-6 border-b border-[#E6E1D6]">
              <CheckCircle2 className="w-11 h-11 text-[#4A5D4E] mx-auto mb-3" strokeWidth={1.5} />
              <p className="text-[12px] text-[#4A5D4E] font-medium">
                Order #{confirmation.orderNumber} Confirmed
              </p>
              <h3 className="mt-1.5 font-serif text-[26px] text-[#1F1E1C]">
                Thank you, {confirmation.shipping.fullName.split(' ')[0]}
              </h3>
              <p className="mt-2 text-[13px] text-[#6E6A63]">
                Preparing shipment for estimated arrival by {confirmation.estimatedDelivery}.
              </p>
            </div>

            <div className="py-5 space-y-4 text-[13px] flex-1">
              <div>
                <h4 className="text-[12px] font-semibold text-[#1F1E1C] mb-2">Receipt</h4>
                <ul className="space-y-2">
                  {confirmation.items.map((item, idx) => (
                    <li key={idx} className="flex justify-between text-[#6E6A63]">
                      <span className="pr-2">
                        {item.quantity} × {item.name} · {item.variantName}
                      </span>
                      <span className="tabular-nums text-[#1F1E1C]">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="pt-3 border-t border-[#E6E1D6] space-y-1.5">
                <div className="flex justify-between text-[#6E6A63]">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums">${confirmation.subtotal.toFixed(2)}</dd>
                </div>
                {confirmation.discount > 0 && (
                  <div className="flex justify-between text-[#4A5D4E]">
                    <dt>Discount ({confirmation.promoCode})</dt>
                    <dd className="tabular-nums">&minus;${confirmation.discount.toFixed(2)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-[#6E6A63]">
                  <dt>Shipping</dt>
                  <dd className="tabular-nums">
                    {confirmation.shippingCost === 0 ? 'Free' : `$${confirmation.shippingCost.toFixed(2)}`}
                  </dd>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E6E1D6] font-semibold text-[#1F1E1C]">
                  <dt>Total Paid</dt>
                  <dd className="tabular-nums">${confirmation.total.toFixed(2)}</dd>
                </div>
              </dl>

              <div className="p-4 bg-[#FFFFFF] border border-[#E6E1D6] rounded-sm text-[12px] text-[#6E6A63] space-y-1">
                <p className="text-[#1F1E1C] font-medium">Delivering To</p>
                <p>{confirmation.shipping.fullName}</p>
                <p>{confirmation.shipping.address}</p>
                <p>
                  {confirmation.shipping.city}, {confirmation.shipping.postalCode} · {confirmation.shipping.country}
                </p>
                <p className="pt-1 text-[#6E6A63]">
                  {confirmation.paymentMethod === 'cod'
                    ? 'Payment: Cash on Delivery'
                    : `Payment: Card ending in ${cardLastFour} (simulated)`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full h-11 bg-[#1F1E1C] hover:bg-[#4A5D4E] text-[#FFFFFF] text-[14px] font-medium rounded-sm transition-colors mt-4"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
