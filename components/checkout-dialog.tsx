"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Store, Truck, X } from "lucide-react";
import { toast } from "sonner";

import type { CartItem } from "@/components/cart-provider";
import { useCart } from "@/components/cart-provider";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { checkoutSchema } from "@/lib/validation/order";

type DeliveryMethod = "delivery" | "pickup";

type ConfirmedOrderItem = {
  name: string;
  price: number;
  quantity: number;
};

type ConfirmedOrder = {
  id: string;
  number: string;
  customerName: string;
  phone: string;
  deliveryMethod: DeliveryMethod;
  address?: string;
  items: ConfirmedOrderItem[];
  total: number;
  createdAt: string;
};

type FieldErrors = {
  name?: string;
  phone?: string;
  address?: string;
};

function formatPrice(price: number) {
  return `${price.toLocaleString("ru-RU")} ₽`;
}

export function CheckoutDialog({
  items,
  totalPrice,
  onOpenChange,
}: {
  items: CartItem[];
  totalPrice: number;
  onOpenChange: (open: boolean) => void;
}) {
  const { clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("delivery");
  const [address, setAddress] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isSubmitting) {
        onOpenChange(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onOpenChange, isSubmitting]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const parsed = checkoutSchema.safeParse({
      name,
      phone,
      deliveryMethod,
      address: deliveryMethod === "delivery" ? address : undefined,
      items: items.map((item) => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
    });

    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        name: flat.name?.[0],
        phone: flat.phone?.[0],
        address: flat.address?.[0],
      });
      const firstItemError = flat.items?.[0];
      if (firstItemError) {
        setFormError(firstItemError);
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json().catch(() => null)) as {
        order?: ConfirmedOrder;
        error?: string;
      } | null;

      if (!response.ok || !data?.order) {
        setFormError(
          data?.error ?? "Не удалось оформить заказ. Попробуйте позже."
        );
        return;
      }

      setConfirmedOrder(data.order);
      clearCart();
      toast.success("Заказ оформлен", {
        description: `Номер заказа: ${data.order.number}`,
      });
    } catch {
      setFormError("Нет соединения с сервером. Попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (confirmedOrder) {
    return (
      <div
        className="fixed inset-0 z-[70] flex items-stretch justify-center sm:items-center sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label="Подтверждение заказа"
      >
        <button
          type="button"
          aria-label="Закрыть подтверждение"
          onClick={() => onOpenChange(false)}
          className="absolute inset-0 h-full w-full animate-in fade-in bg-neutral-950/40 duration-300"
        />

        <div className="relative flex w-full flex-col overflow-y-auto bg-white text-neutral-950 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-300 sm:max-w-md">
          <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-5 py-5 sm:px-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">
                FiftyPro
              </p>
              <h2 className="mt-1 text-2xl font-medium tracking-tight">
                Заказ принят
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Закрыть"
              className="flex h-10 w-10 items-center justify-center text-neutral-500 transition-colors hover:text-neutral-950"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="px-5 py-6 sm:px-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-950 text-white">
              <Check className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-neutral-600">
              Спасибо за заказ! Мы свяжемся с вами по указанному телефону.
            </p>

            <dl className="mt-6 space-y-3 border-y border-neutral-200 py-5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                  Номер заказа
                </dt>
                <dd className="text-lg font-medium tracking-tight tabular-nums">
                  {confirmedOrder.number}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                  Получение
                </dt>
                <dd className="text-right tracking-tight">
                  {confirmedOrder.deliveryMethod === "delivery"
                    ? "Доставка"
                    : "Самовывоз"}
                </dd>
              </div>
              {confirmedOrder.deliveryMethod === "delivery" &&
              confirmedOrder.address ? (
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                    Адрес
                  </dt>
                  <dd className="max-w-[60%] text-right tracking-tight">
                    {confirmedOrder.address}
                  </dd>
                </div>
              ) : null}
            </dl>

            <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-neutral-500">
              Состав заказа
            </p>
            <ul className="mt-3 divide-y divide-neutral-200">
              {confirmedOrder.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 py-3 text-sm"
                >
                  <span className="min-w-0">
                    {item.name}
                    <span className="ml-2 text-neutral-500">
                      × {item.quantity}
                    </span>
                  </span>
                  <span className="shrink-0 tabular-nums">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-neutral-200 pt-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                Итого
              </span>
              <span className="text-2xl font-medium tracking-tight tabular-nums">
                {formatPrice(confirmedOrder.total)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="mt-6 inline-flex h-14 w-full items-center justify-center bg-neutral-950 px-6 text-[11px] uppercase tracking-[0.22em] text-white transition-colors hover:bg-neutral-800"
            >
              Готово
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-stretch justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Оформление заказа"
    >
      <button
        type="button"
        aria-label="Закрыть оформление заказа"
        onClick={() => onOpenChange(false)}
        className="absolute inset-0 h-full w-full animate-in fade-in bg-neutral-950/40 duration-300"
      />

      <div className="relative flex w-full flex-col overflow-y-auto bg-white text-neutral-950 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-300 sm:max-w-md">
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-5 py-5 sm:px-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">
              Ваш заказ · {formatPrice(totalPrice)}
            </p>
            <h2 className="mt-1 text-2xl font-medium tracking-tight">
              Оформление
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Закрыть"
            className="flex h-10 w-10 items-center justify-center text-neutral-500 transition-colors hover:text-neutral-950"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="px-5 py-6 sm:px-6">
          <div className="space-y-5">
            <div>
              <label
                htmlFor="order-name"
                className="text-[10px] uppercase tracking-[0.22em] text-neutral-500"
              >
                Имя
              </label>
              <Input
                id="order-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Как к вам обращаться"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={Boolean(fieldErrors.name)}
                className={cn(
                  "mt-2 h-12 rounded-none border-neutral-300 bg-white px-3 text-base tracking-tight shadow-none focus-visible:border-neutral-950 focus-visible:ring-0 focus-visible:ring-offset-0",
                  fieldErrors.name && "border-red-500"
                )}
              />
              {fieldErrors.name ? (
                <p className="mt-2 text-xs text-red-600">{fieldErrors.name}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="order-phone"
                className="text-[10px] uppercase tracking-[0.22em] text-neutral-500"
              >
                Телефон
              </label>
              <Input
                id="order-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="+7 (999) 123-45-67"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                aria-invalid={Boolean(fieldErrors.phone)}
                className={cn(
                  "mt-2 h-12 rounded-none border-neutral-300 bg-white px-3 text-base tracking-tight shadow-none focus-visible:border-neutral-950 focus-visible:ring-0 focus-visible:ring-offset-0",
                  fieldErrors.phone && "border-red-500"
                )}
              />
              {fieldErrors.phone ? (
                <p className="mt-2 text-xs text-red-600">{fieldErrors.phone}</p>
              ) : null}
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                Способ получения
              </span>
              <div className="mt-2 grid grid-cols-2 border border-neutral-300">
                <button
                  type="button"
                  aria-pressed={deliveryMethod === "delivery"}
                  onClick={() => setDeliveryMethod("delivery")}
                  className={cn(
                    "flex h-12 items-center justify-center gap-2 text-[11px] uppercase tracking-[0.16em] transition-colors",
                    deliveryMethod === "delivery"
                      ? "bg-neutral-950 text-white"
                      : "bg-white text-neutral-500 hover:text-neutral-950"
                  )}
                >
                  <Truck className="h-4 w-4" strokeWidth={1.5} />
                  Доставка
                </button>
                <button
                  type="button"
                  aria-pressed={deliveryMethod === "pickup"}
                  onClick={() => {
                    setDeliveryMethod("pickup");
                    setFieldErrors((current) => ({
                      ...current,
                      address: undefined,
                    }));
                  }}
                  className={cn(
                    "flex h-12 items-center justify-center gap-2 border-l border-neutral-300 text-[11px] uppercase tracking-[0.16em] transition-colors",
                    deliveryMethod === "pickup"
                      ? "bg-neutral-950 text-white"
                      : "bg-white text-neutral-500 hover:text-neutral-950"
                  )}
                >
                  <Store className="h-4 w-4" strokeWidth={1.5} />
                  Самовывоз
                </button>
              </div>
            </div>

            {deliveryMethod === "delivery" ? (
              <div>
                <label
                  htmlFor="order-address"
                  className="text-[10px] uppercase tracking-[0.22em] text-neutral-500"
                >
                  Адрес доставки
                </label>
                <Input
                  id="order-address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  placeholder="Улица, дом, квартира"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  aria-invalid={Boolean(fieldErrors.address)}
                  className={cn(
                    "mt-2 h-12 rounded-none border-neutral-300 bg-white px-3 text-base tracking-tight shadow-none focus-visible:border-neutral-950 focus-visible:ring-0 focus-visible:ring-offset-0",
                    fieldErrors.address && "border-red-500"
                  )}
                />
                {fieldErrors.address ? (
                  <p className="mt-2 text-xs text-red-600">
                    {fieldErrors.address}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>

          {formError ? (
            <p
              role="alert"
              className="mt-5 border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
            >
              {formError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 inline-flex h-14 w-full items-center justify-center bg-neutral-950 px-6 text-[11px] uppercase tracking-[0.22em] text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? "Оформляем…"
              : `Подтвердить · ${formatPrice(totalPrice)}`}
          </button>
        </form>
      </div>
    </div>
  );
}
