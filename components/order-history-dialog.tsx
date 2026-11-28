"use client";

import { useEffect, useState } from "react";
import { LogIn, Receipt, X } from "lucide-react";

import { useAuth } from "@/components/auth-provider";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type OrderStatus = "new" | "processing" | "done" | "cancelled";

type OrderItem = {
  name: string;
  price: number;
  quantity: number;
};

type HistoryOrder = {
  id: string;
  number: string;
  customerName: string;
  phone: string;
  deliveryMethod: "delivery" | "pickup";
  address?: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  new: "Новый",
  processing: "В обработке",
  done: "Выполнен",
  cancelled: "Отменён",
};

function formatPrice(price: number) {
  return `${price.toLocaleString("ru-RU")} ₽`;
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function OrderHistoryDialog({
  onOpenChange,
  onRequestLogin,
}: {
  onOpenChange: (open: boolean) => void;
  onRequestLogin: () => void;
}) {
  const { user, isLoading: isAuthLoading } = useAuth();
  const [orders, setOrders] = useState<HistoryOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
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
  }, [onOpenChange]);

  useEffect(() => {
    if (isAuthLoading || !user) {
      return;
    }

    let isActive = true;

    fetch("/api/orders")
      .then((response) => {
        if (!response.ok) {
          throw new Error("request failed");
        }
        return response.json() as Promise<{ orders?: HistoryOrder[] }>;
      })
      .then((data) => {
        if (isActive) {
          setOrders(data.orders ?? []);
        }
      })
      .catch(() => {
        if (isActive) {
          setError("Не удалось загрузить историю заказов. Попробуйте позже.");
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [user, isAuthLoading]);

  const showAuthPrompt = !isAuthLoading && !user;

  return (
    <div
      className="fixed inset-0 z-[65] flex items-stretch justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="История заказов"
    >
      <button
        type="button"
        aria-label="Закрыть историю заказов"
        onClick={() => onOpenChange(false)}
        className="absolute inset-0 h-full w-full animate-in fade-in bg-neutral-950/40 duration-300"
      />

      <div className="relative flex w-full flex-col overflow-y-auto bg-white text-neutral-950 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-300 sm:max-w-lg">
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-5 py-5 sm:px-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">
              Аккаунт
            </p>
            <h2 className="mt-1 text-2xl font-medium tracking-tight">
              История заказов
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

        {showAuthPrompt ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-500">
              <LogIn className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-lg font-medium tracking-tight">
                Войдите, чтобы увидеть историю
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-500">
                После входа здесь появятся ваши заказы с составом, суммой и
                статусом.
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestLogin}
              className="inline-flex h-12 items-center justify-center bg-neutral-950 px-6 text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
            >
              Войти
            </button>
          </div>
        ) : isAuthLoading || isLoading ? (
          <div className="flex-1 space-y-4 px-5 py-6 sm:px-6">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="space-y-3 border border-neutral-200 p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-5 w-20" />
                </div>
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
                <div className="flex items-center justify-between gap-4 pt-2">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-5 w-20" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center">
            <p className="max-w-xs text-sm leading-relaxed text-neutral-500">
              {error}
            </p>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="inline-flex h-11 items-center justify-center border border-neutral-300 px-6 text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-neutral-950"
            >
              Закрыть
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-500">
              <Receipt className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-lg font-medium tracking-tight">
                Заказов пока нет
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-500">
                Оформите первый заказ — он появится здесь с составом, суммой и
                статусом.
              </p>
            </div>
            <a
              href="#menu"
              onClick={() => onOpenChange(false)}
              className="inline-flex h-12 items-center justify-center bg-neutral-950 px-6 text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
            >
              Перейти в меню
            </a>
          </div>
        ) : (
          <ul className="flex-1 divide-y divide-neutral-200 px-5 sm:px-6">
            {orders.map((order) => (
              <li key={order.id} className="py-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                      Заказ
                    </p>
                    <p className="mt-1 text-base font-medium tracking-tight tabular-nums">
                      {order.number}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]",
                      order.status === "cancelled"
                        ? "border-neutral-300 text-neutral-500"
                        : order.status === "done"
                          ? "border-neutral-300 text-neutral-600"
                          : "border-neutral-950 bg-neutral-950 text-white"
                    )}
                  >
                    {STATUS_LABELS[order.status]}
                  </span>
                </div>

                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-neutral-500">
                  {formatDate(order.createdAt)}
                </p>

                <ul className="mt-4 space-y-2">
                  {order.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-4 text-sm"
                    >
                      <span className="min-w-0">
                        {item.name}
                        <span className="ml-2 text-neutral-500">
                          × {item.quantity}
                        </span>
                      </span>
                      <span className="shrink-0 tabular-nums text-neutral-600">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-neutral-200 pt-4">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                    Сумма
                  </span>
                  <span className="text-lg font-medium tracking-tight tabular-nums">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
