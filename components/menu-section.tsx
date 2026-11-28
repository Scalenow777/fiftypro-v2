"use client";

import { useState } from "react";
import { Heart, Plus, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { menuCategories, type MenuDish } from "@/lib/menu-data";
import { useCart } from "@/components/cart-provider";
import { useFavorites } from "@/components/favorites-provider";
import { cn } from "@/lib/utils";

function formatPrice(price: number) {
  return `${price.toLocaleString("ru-RU")} ₽`;
}

export function MenuSection() {
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const activeCategory =
    menuCategories.find((category) => category.id === activeId) ??
    menuCategories[0];

  function handleAdd(dish: MenuDish, categoryTitle: string) {
    addItem(dish);
    toast.success(`${dish.name} добавлен в корзину`, {
      description: `${categoryTitle} · ${formatPrice(dish.price)}`,
    });
  }

  function handleToggleFavorite(dish: MenuDish) {
    const wasFavorite = isFavorite(dish.name);
    toggleFavorite(dish.name);
    toast.success(
      wasFavorite
        ? `${dish.name} удалён из избранного`
        : `${dish.name} добавлен в избранное`
    );
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Категории меню"
        className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0"
      >
        {menuCategories.map((category) => {
          const isActive = category.id === activeId;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(category.id)}
              className={cn(
                "shrink-0 border px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] transition-colors sm:text-[11px]",
                isActive
                  ? "border-neutral-950 bg-neutral-950 text-white"
                  : "border-neutral-200 bg-white text-neutral-500 hover:border-neutral-400 hover:text-neutral-950"
              )}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-label={activeCategory.title}
        className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-300"
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-neutral-200 pb-4">
          <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
            {activeCategory.title}
          </h3>
          <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 sm:text-[11px]">
            {activeCategory.caption}
          </p>
        </div>

        <ul className="grid gap-px bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
          {activeCategory.dishes.map((dish, index) => {
            const favorite = isFavorite(dish.name);
            return (
              <li key={dish.name} className="bg-white">
                <article className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.24em] text-neutral-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h4 className="mt-2 text-base leading-snug tracking-tight sm:text-lg">
                        {dish.name}
                      </h4>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <span className="text-base font-medium tracking-tight sm:text-lg">
                        {formatPrice(dish.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleFavorite(dish)}
                        aria-label={
                          favorite
                            ? `Убрать «${dish.name}» из избранного`
                            : `Добавить «${dish.name}» в избранное`
                        }
                        aria-pressed={favorite}
                        title={
                          favorite
                            ? "Убрать из избранного"
                            : "Добавить в избранное"
                        }
                        className={cn(
                          "flex h-9 w-9 items-center justify-center border transition-colors",
                          favorite
                            ? "border-neutral-950 bg-neutral-950 text-white hover:bg-neutral-800"
                            : "border-neutral-200 text-neutral-500 hover:border-neutral-400 hover:text-neutral-950"
                        )}
                      >
                        <Heart
                          className="h-4 w-4"
                          strokeWidth={1.5}
                          fill={favorite ? "currentColor" : "none"}
                        />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAdd(dish, activeCategory.title)}
                    className="group mt-6 inline-flex h-11 items-center justify-center gap-2 border border-neutral-950 bg-neutral-950 px-4 text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 sm:text-[11px]"
                  >
                    <ShoppingBag
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                    Добавить в корзину
                    <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
