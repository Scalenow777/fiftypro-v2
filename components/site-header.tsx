"use client";

import { useState } from "react";
import { LogOut, Receipt, ShoppingBag, User } from "lucide-react";
import { toast } from "sonner";

import { AuthDialog } from "@/components/auth-dialog";
import { useAuth } from "@/components/auth-provider";
import { CartPanel } from "@/components/cart-panel";
import { useCart } from "@/components/cart-provider";
import { OrderHistoryDialog } from "@/components/order-history-dialog";

export function SiteHeader() {
  const { totalQuantity, openCart } = useCart();
  const { user, logout } = useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  async function handleLogout() {
    await logout();
    toast.success("Вы вышли из аккаунта");
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-neutral-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="flex h-16 items-center justify-between md:h-20">
            <a
              href="#top"
              className="text-base font-semibold uppercase tracking-[0.24em] sm:text-lg"
            >
              FiftyPro
            </a>

            <nav className="hidden items-center gap-9 text-[11px] uppercase tracking-[0.24em] text-neutral-500 md:flex">
              <a
                href="#menu"
                className="transition-colors hover:text-neutral-950"
              >
                Меню
              </a>
              <a
                href="#favorites"
                className="transition-colors hover:text-neutral-950"
              >
                Избранное
              </a>
              <a
                href="#about"
                className="transition-colors hover:text-neutral-950"
              >
                Философия
              </a>
              <a
                href="#booking"
                className="transition-colors hover:text-neutral-950"
              >
                Бронирование
              </a>
              <a
                href="#contacts"
                className="transition-colors hover:text-neutral-950"
              >
                Контакты
              </a>
            </nav>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsHistoryOpen(true)}
                aria-label="История заказов"
                title="История заказов"
                className="flex h-10 w-10 items-center justify-center text-neutral-700 transition-colors hover:text-neutral-950"
              >
                <Receipt className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={openCart}
                aria-label={
                  totalQuantity > 0
                    ? `Корзина, ${totalQuantity} позиций`
                    : "Корзина"
                }
                className="relative flex h-10 w-10 items-center justify-center text-neutral-700 transition-colors hover:text-neutral-950"
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
                {totalQuantity > 0 ? (
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-950 px-1 text-[9px] font-medium leading-none text-white tabular-nums">
                    {totalQuantity}
                  </span>
                ) : null}
              </button>
              {user ? (
                <div className="flex items-center gap-1">
                  <div
                    title={user.identifier}
                    className="flex h-10 max-w-[130px] items-center gap-2 px-2 text-neutral-700 sm:max-w-[200px]"
                  >
                    <User
                      className="h-[18px] w-[18px] shrink-0"
                      strokeWidth={1.5}
                    />
                    <span className="truncate text-[10px] uppercase tracking-[0.16em]">
                      {user.identifier}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Выйти из аккаунта"
                    className="flex h-10 w-10 items-center justify-center text-neutral-700 transition-colors hover:text-neutral-950"
                  >
                    <LogOut className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsAuthOpen(true)}
                  aria-label="Войти"
                  className="flex h-10 items-center gap-2 px-2 text-neutral-700 transition-colors hover:text-neutral-950"
                >
                  <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  <span className="text-[10px] uppercase tracking-[0.18em]">
                    Войти
                  </span>
                </button>
              )}
            </div>
          </div>

          <nav className="flex items-center gap-6 overflow-x-auto whitespace-nowrap border-t border-neutral-200/70 py-3 text-[10px] uppercase tracking-[0.24em] text-neutral-500 md:hidden">
            <a
              href="#menu"
              className="transition-colors hover:text-neutral-950"
            >
              Меню
            </a>
            <a
              href="#favorites"
              className="transition-colors hover:text-neutral-950"
            >
              Избранное
            </a>
            <a
              href="#about"
              className="transition-colors hover:text-neutral-950"
            >
              Философия
            </a>
            <a
              href="#booking"
              className="transition-colors hover:text-neutral-950"
            >
              Бронирование
            </a>
            <a
              href="#contacts"
              className="transition-colors hover:text-neutral-950"
            >
              Контакты
            </a>
          </nav>
        </div>
      </header>

      <CartPanel />
      {isHistoryOpen ? (
        <OrderHistoryDialog
          onOpenChange={setIsHistoryOpen}
          onRequestLogin={() => {
            setIsHistoryOpen(false);
            setIsAuthOpen(true);
          }}
        />
      ) : null}
      {isAuthOpen ? <AuthDialog onOpenChange={setIsAuthOpen} /> : null}
    </>
  );
}
