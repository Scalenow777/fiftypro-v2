"use client";

import { Heart, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { menuCategories, type MenuDish } from "@/lib/menu-data";
import { useCart } from "@/components/cart-provider";
import { useFavorites } from "@/components/favorites-provider";

type FavoriteDish = MenuDish & { categoryTitle: string };

const dishesByName = new Map<string, FavoriteDish>(
  menuCategories.flatMap((category) =>
    category.dishes.map((dish): [string, FavoriteDish] => [
      dish.name,
      { ...dish, categoryTitle: category.title },
    ])
  )
);

function formatPrice(price: number) {
  return `${price.toLocaleString("ru-RU")} ₽`;
}

export function FavoritesSection() {
  const { favorites, removeFavorite } = useFavorites();
  const { addItem } = useCart();

  const dishes = favorites.flatMap((name) => {
    const dish = dishesByName.get(name);
    return dish ? [dish] : [];
  });

  function handleAdd(dish: FavoriteDish) {
    addItem(dish);
    toast.success(`${dish.name} добавлен в корзину`, {
      description: `${dish.categoryTitle} · ${formatPrice(dish.price)}`,
    });
  }

  function handleRemove(dish: FavoriteDish) {
    removeFavorite(dish.name);
    toast.success(`${dish.name} удалён из избранного`);
  }

  if (dishes.length === 0) {
    return (
      <div className="mt-10 flex flex-col items-center justify-center border border-dashed border-neutral-300 px-6 py-16 text-center sm:py-20">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
          <Heart className="h-6 w-6" strokeWidth={1.5} />
        </span>
        <p className="mt-5 text-base font-medium tracking-tight sm:text-lg">
          В избранном пока пусто
        </p>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-500">
          Нажмите на сердечко рядом с блюдом в меню, чтобы сохранить его здесь.
        </p>
        <a
          href="#menu"
          className="mt-6 inline-flex h-11 items-center justify-center border border-neutral-950 px-6 text-[10px] uppercase tracking-[0.18em] transition-colors hover:bg-neutral-950 hover:text-white sm:text-[11px]"
        >
          Перейти в меню
        </a>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 sm:text-[11px]">
        Сохранено блюд: {dishes.length}
      </p>
      <ul className="mt-5 grid gap-px bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
        {dishes.map((dish) => (
          <li key={dish.name} className="bg-white">
            <article className="flex h-full flex-col justify-between p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-neutral-400">
                    {dish.categoryTitle}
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
                    onClick={() => handleRemove(dish)}
                    aria-label={`Убрать «${dish.name}» из избранного`}
                    title="Убрать из избранного"
                    className="flex h-9 w-9 items-center justify-center border border-neutral-950 bg-neutral-950 text-white transition-colors hover:bg-neutral-800"
                  >
                    <Heart
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      fill="currentColor"
                    />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleAdd(dish)}
                className="group mt-6 inline-flex h-11 items-center justify-center gap-2 border border-neutral-950 bg-neutral-950 px-4 text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 sm:text-[11px]"
              >
                <ShoppingBag
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
                Добавить в корзину
              </button>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
