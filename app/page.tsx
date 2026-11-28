import { ArrowDown, ArrowUpRight } from "lucide-react";

import { AuthProvider } from "@/components/auth-provider";
import { CartProvider } from "@/components/cart-provider";
import { FavoritesProvider } from "@/components/favorites-provider";
import { FavoritesSection } from "@/components/favorites-section";
import { MenuSection } from "@/components/menu-section";
import { ReservationSection } from "@/components/reservation-section";
import { SiteHeader } from "@/components/site-header";

const facts = [
  { label: "Кухня", value: "Современная классика" },
  { label: "Атмосфера", value: "Тишина и свет" },
  { label: "Формат", value: "Ужин и вино" },
];

export default function HomePage() {
  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
          <div className="bg-white text-neutral-950">
            <SiteHeader />

            <section
              id="top"
              className="mx-auto flex min-h-svh max-w-[1400px] flex-col justify-center px-5 pb-12 pt-32 sm:px-8 md:pb-16 md:pt-36"
            >
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.32em] text-neutral-500 sm:text-[11px]">
                  <span className="h-px w-10 bg-neutral-400" />
                  Ресторан · Москва
                </div>
                <h1 className="mt-5 text-[clamp(3.5rem,17vw,16rem)] font-medium leading-[0.8] tracking-[-0.06em] md:mt-7">
                  FiftyPro
                </h1>
              </div>

              <div className="mt-10 grid gap-10 border-t border-neutral-200 pt-8 md:mt-12 md:pt-10 lg:grid-cols-12 lg:gap-8">
                <div className="flex flex-col justify-between gap-10 lg:col-span-7">
                  <p className="max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                    Искусство вкуса в чёрно-белых тонах. Гастрономия, где
                    классика встречает современность.
                  </p>

                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
                    <a
                      href="#menu"
                      className="group inline-flex h-14 items-center justify-center gap-3 bg-neutral-950 px-8 text-[11px] uppercase tracking-[0.22em] text-white transition-colors hover:bg-neutral-800"
                    >
                      Смотреть меню
                      <ArrowDown
                        className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                        strokeWidth={1.5}
                      />
                    </a>
                    <a
                      href="tel:+79991234567"
                      className="inline-flex items-center text-lg tracking-tight text-neutral-950 underline-offset-8 transition-colors hover:text-neutral-600 hover:underline"
                    >
                      +7 (999) 123-45-67
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 lg:pl-8 xl:pl-12">
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-neutral-200 bg-neutral-50">
                    <div
                      className="absolute inset-y-0 left-1/3 w-px bg-neutral-200"
                      aria-hidden
                    />
                    <div
                      className="absolute inset-x-0 top-1/2 h-px bg-neutral-200"
                      aria-hidden
                    />
                    <svg
                      viewBox="0 0 480 360"
                      className="absolute inset-0 h-full w-full text-neutral-950"
                      aria-hidden
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.8"
                        opacity="0.35"
                      >
                        <circle cx="240" cy="180" r="128" />
                        <circle cx="240" cy="180" r="100" />
                        <circle cx="240" cy="180" r="72" />
                        <circle cx="240" cy="180" r="44" />
                        <line x1="112" y1="180" x2="368" y2="180" />
                        <line x1="240" y1="52" x2="240" y2="308" />
                      </g>
                      <circle cx="312" cy="244" r="22" fill="currentColor" />
                    </svg>
                    <span className="absolute left-5 top-5 text-[10px] uppercase tracking-[0.3em] text-neutral-500">
                      Est. 50
                    </span>
                    <span className="absolute right-5 top-5 text-[10px] uppercase tracking-[0.3em] text-neutral-500">
                      01 / 04
                    </span>
                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">
                          Сезонное меню
                        </p>
                        <p className="mt-1.5 text-lg font-medium tracking-tight">
                          Чёрное и белое
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-5 w-5 text-neutral-950"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-neutral-200 pt-5 text-[10px] uppercase tracking-[0.24em] text-neutral-500 sm:text-[11px]">
                <span>Ежедневно · 12:00–00:00</span>
                <span className="hidden h-1 w-1 rounded-full bg-neutral-300 sm:block" />
                <span>Москва, Пятницкая, 50</span>
              </div>
            </section>

            <section
              id="about"
              className="scroll-mt-32 md:scroll-mt-24 border-y border-neutral-200 bg-neutral-50"
            >
              <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 md:py-24">
                <div className="grid gap-10 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-5">
                    <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.32em] text-neutral-500 sm:text-[11px]">
                      <span className="h-px w-10 bg-neutral-400" />
                      Философия
                    </div>
                    <h2 className="mt-6 max-w-md text-3xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-5xl">
                      Классика, в которой нет ничего лишнего.
                    </h2>
                  </div>
                  <div className="md:col-span-7 md:pl-8 xl:pl-16">
                    <p className="max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                      FiftyPro — это разговор о вкусе без суеты. Белый свет,
                      чёрные линии, честные продукты и блюда, в которых узнаётся
                      знакомое, но звучит по-новому.
                    </p>
                    <dl className="mt-10 grid gap-px border-t border-neutral-200 bg-neutral-200 sm:grid-cols-3">
                      {facts.map((fact) => (
                        <div key={fact.label} className="bg-neutral-50 pt-5">
                          <dt className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">
                            {fact.label}
                          </dt>
                          <dd className="mt-2 text-sm tracking-tight sm:text-base">
                            {fact.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </section>

            <section id="menu" className="scroll-mt-32 md:scroll-mt-24">
              <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 md:py-24">
                <div className="flex flex-col gap-6 border-b border-neutral-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.32em] text-neutral-500 sm:text-[11px]">
                      <span className="h-px w-10 bg-neutral-400" />
                      Раздел 01
                    </div>
                    <h2 className="mt-4 text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.9] tracking-[-0.05em]">
                      Меню
                    </h2>
                  </div>
                  <p className="max-w-sm text-sm leading-relaxed text-neutral-600 sm:text-base">
                    Выберите категорию и добавьте блюда в корзину. Цены указаны
                    в рублях.
                  </p>
                </div>

                <MenuSection />
              </div>
            </section>

            <section
              id="favorites"
              className="scroll-mt-32 border-t border-neutral-200 bg-neutral-50 md:scroll-mt-24"
            >
              <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 md:py-24">
                <div className="flex flex-col gap-6 border-b border-neutral-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.32em] text-neutral-500 sm:text-[11px]">
                      <span className="h-px w-10 bg-neutral-400" />
                      Раздел 02
                    </div>
                    <h2 className="mt-4 text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.9] tracking-[-0.05em]">
                      Избранное
                    </h2>
                  </div>
                  <p className="max-w-sm text-sm leading-relaxed text-neutral-600 sm:text-base">
                    Блюда, которые вы отметили сердечком. Их можно сразу
                    добавить в корзину.
                  </p>
                </div>

                <FavoritesSection />
              </div>
            </section>

            <section
              id="booking"
              className="scroll-mt-32 border-t border-neutral-200 bg-neutral-50 md:scroll-mt-24"
            >
              <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 md:py-24">
                <div className="grid gap-10 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-5">
                    <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.32em] text-neutral-500 sm:text-[11px]">
                      <span className="h-px w-10 bg-neutral-400" />
                      Раздел 03
                    </div>
                    <h2 className="mt-4 text-[clamp(2.5rem,7vw,5rem)] font-medium leading-[0.9] tracking-[-0.05em]">
                      Бронирование
                    </h2>
                    <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-600 sm:text-lg">
                      Оставьте заявку на столик — мы перезвоним и подтвердим
                      бронирование. Для компаний от шести гостей позвоните нам
                      напрямую.
                    </p>
                    <dl className="mt-10 grid gap-px border-t border-neutral-200 bg-neutral-200 sm:grid-cols-2">
                      <div className="bg-neutral-50 pt-5 pr-4">
                        <dt className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">
                          Часы работы
                        </dt>
                        <dd className="mt-2 text-sm tracking-tight sm:text-base">
                          Ежедневно · 12:00–00:00
                        </dd>
                      </div>
                      <div className="bg-neutral-50 pt-5 sm:pl-4">
                        <dt className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">
                          Телефон
                        </dt>
                        <dd className="mt-2 text-sm tracking-tight sm:text-base">
                          <a
                            href="tel:+79991234567"
                            className="underline-offset-4 transition-colors hover:text-neutral-600 hover:underline"
                          >
                            +7 (999) 123-45-67
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </div>
                  <div className="md:col-span-7 md:pl-8 xl:pl-16">
                    <ReservationSection />
                  </div>
                </div>
              </div>
            </section>

            <footer
              id="contacts"
              className="scroll-mt-32 md:scroll-mt-24 bg-neutral-950 text-white"
            >
              <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 md:py-24">
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.32em] text-white/50 sm:text-[11px]">
                  <span className="h-px w-10 bg-white/40" />
                  Связаться
                </div>
                <a
                  href="mailto:FiftyPro@mail.ru"
                  className="mt-6 block break-words text-[clamp(2rem,9vw,8rem)] font-medium leading-[0.95] tracking-[-0.04em] transition-opacity hover:opacity-70"
                >
                  FiftyPro@mail.ru
                </a>

                <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/40">
                      Ресторан
                    </p>
                    <p className="mt-2 text-lg tracking-tight sm:text-xl">
                      FiftyPro
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/40">
                      Телефон
                    </p>
                    <a
                      href="tel:+79991234567"
                      className="mt-2 inline-block text-lg tracking-tight transition-opacity hover:opacity-70 sm:text-xl"
                    >
                      +7 (999) 123-45-67
                    </a>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/40">
                      Адрес
                    </p>
                    <p className="mt-2 text-lg tracking-tight sm:text-xl">
                      Москва, Пятницкая, 50
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/40">
                      Часы
                    </p>
                    <p className="mt-2 text-lg tracking-tight sm:text-xl">
                      Ежедневно · 12:00–00:00
                    </p>
                  </div>
                </div>

                <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-[10px] uppercase tracking-[0.22em] text-white/40 sm:flex-row sm:items-center sm:justify-between sm:text-[11px]">
                  <span>© {new Date().getFullYear()} FiftyPro</span>
                  <div className="flex gap-6">
                    <a
                      href="#menu"
                      className="transition-colors hover:text-white"
                    >
                      Меню
                    </a>
                    <a
                      href="#about"
                      className="transition-colors hover:text-white"
                    >
                      Философия
                    </a>
                    <a
                      href="#top"
                      className="transition-colors hover:text-white"
                    >
                      Наверх
                    </a>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}
