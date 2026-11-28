"use client";

import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

import { CheckoutDialog } from "@/components/checkout-dialog";
import { useCart, type CartItem } from "@/components/cart-provider";
import { cn } from "@/lib/utils";

function formatPrice(price: number) {
  return `${price.toLocaleString("ru-RU")} ₽`;
}

type CheckoutSnapshot = {
  items: CartItem[];
  totalPrice: number;
};

export function CartPanel() {
  const {
    items,
    totalQuantity,
    totalPrice,
    isOpen,
    increment,
    decrement,
    removeItem,
    closeCart,
  } = useCart();
  const [checkout, setCheckout] = useState<CheckoutSnapshot | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeCart();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, closeCart]);

  function handleCheckout() {
    setCheckout({ items: [...items], totalPrice });
    closeCart();
  }

  return (
    <>
      {isOpen ? (
        <div
          className="fixed inset-0 z-[60]"
          role="dialog"
          aria-modal="true"
          aria-label="Корзина"
        >
          <button
            type="button"
            aria-label="Закрыть корзину"
            onClick={closeCart}
            className="absolute inset-0 h-full w-full animate-in fade-in bg-neutral-950/40 duration-300"
          />

          <div
            className={cn(
              "absolute flex flex-col bg-white text-neutral-950 shadow-2xl",
              "inset-x-0 bottom-0 max-h-[92svh] animate-in fade-in slide-in-from-bottom-8 duration-300",
              "md:inset-y-0 md:left-auto md:right-0 md:h-full md:max-h-none md:w-full md:max-w-md md:slide-in-from-right-8 md:slide-in-from-bottom-0"
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-5 py-5 sm:px-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">
                  Ваш заказ
                </p>
                <h2 className="mt-1 flex items-baseline gap-3 text-2xl font-medium tracking-tight">
                  Корзина
                  {totalQuantity > 0 ? (
                    <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                      {totalQuantity} поз.
                    </span>
                  ) : null}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Закрыть"
                className="flex h-10 w-10 items-center justify-center text-neutral-500 transition-colors hover:text-neutral-950"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-500">
                  <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-lg font-medium tracking-tight">
                    Ваша корзина пуста
                  </p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-500">
                    Добавьте блюда из меню, чтобы собрать заказ.
                  </p>
                </div>
                <a
                  href="#menu"
                  onClick={closeCart}
                  className="inline-flex h-12 items-center justify-center bg-neutral-950 px-6 text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
                >
                  Перейти в меню
                </a>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-neutral-200 overflow-y-auto px-5 sm:px-6">
                  {items.map((item) => (
                    <li key={item.name} className="py-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-base leading-snug tracking-tight">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs uppercase tracking-[0.14em] text-neutral-500">
                            {formatPrice(item.price)} за позицию
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.name)}
                          aria-label={`Удалить ${item.name}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center text-neutral-400 transition-colors hover:text-neutral-950"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-4">
                        <div className="flex items-center border border-neutral-300">
                          <button
                            type="button"
                            onClick={() => decrement(item.name)}
                            aria-label={`Уменьшить количество ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-neutral-700 transition-colors hover:bg-neutral-100"
                          >
                            <Minus className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                          <span className="w-10 text-center text-sm tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => increment(item.name)}
                            aria-label={`Увеличить количество ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-neutral-700 transition-colors hover:bg-neutral-100"
                          >
                            <Plus className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                        </div>
                        <span className="text-base font-medium tracking-tight tabular-nums">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-neutral-200 px-5 py-5 sm:px-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-neutral-500">
                      Итого
                    </span>
                    <span className="text-2xl font-medium tracking-tight tabular-nums">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="mt-5 inline-flex h-14 w-full items-center justify-center bg-neutral-950 px-6 text-[11px] uppercase tracking-[0.22em] text-white transition-colors hover:bg-neutral-800"
                  >
                    Оформить заказ
                  </button>
                  <a
                    href="#menu"
                    onClick={closeCart}
                    className="mt-3 flex w-full items-center justify-center text-[10px] uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-neutral-950"
                  >
                    Продолжить выбор блюд
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      ) : null}

      {checkout ? (
        <CheckoutDialog
          items={checkout.items}
          totalPrice={checkout.totalPrice}
          onOpenChange={(open) => {
            if (!open) {
              setCheckout(null);
            }
          }}
        />
      ) : null}
    </>
  );
}
