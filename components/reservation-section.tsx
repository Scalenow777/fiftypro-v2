"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CalendarCheck, Check, X } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { MAX_GUESTS, reservationSchema } from "@/lib/validation/reservation";

type ConfirmedReservation = {
  id: string;
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
};

type FieldErrors = {
  date?: string;
  time?: string;
  guests?: string;
  name?: string;
  phone?: string;
};

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function guestsLabel(count: number) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return `${count} гость`;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
    return `${count} гостя`;
  }
  return `${count} гостей`;
}

const inputClassName =
  "mt-2 h-12 rounded-none border-neutral-300 bg-white px-3 text-base tracking-tight shadow-none focus-visible:border-neutral-950 focus-visible:ring-0 focus-visible:ring-offset-0";

const labelClassName =
  "text-[10px] uppercase tracking-[0.22em] text-neutral-500";

export function ReservationSection() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [today, setToday] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedReservation | null>(null);

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  function resetForm() {
    setDate("");
    setTime("");
    setGuests("2");
    setName("");
    setPhone("");
    setFieldErrors({});
    setFormError(null);
    setConfirmed(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const parsed = reservationSchema.safeParse({
      date,
      time,
      guests,
      name,
      phone,
    });

    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        date: flat.date?.[0],
        time: flat.time?.[0],
        guests: flat.guests?.[0],
        name: flat.name?.[0],
        phone: flat.phone?.[0],
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json().catch(() => null)) as {
        reservation?: ConfirmedReservation;
        error?: string;
        details?: Partial<Record<keyof FieldErrors, string[]>>;
      } | null;

      if (!response.ok || !data?.reservation) {
        if (data?.details) {
          setFieldErrors({
            date: data.details.date?.[0],
            time: data.details.time?.[0],
            guests: data.details.guests?.[0],
            name: data.details.name?.[0],
            phone: data.details.phone?.[0],
          });
        }
        setFormError(
          data?.error ?? "Не удалось отправить заявку. Попробуйте позже."
        );
        return;
      }

      setConfirmed(data.reservation);
      toast.success("Заявка на бронь отправлена");
    } catch {
      setFormError("Нет соединения с сервером. Попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (confirmed) {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 border border-neutral-200 bg-white p-6 duration-500 sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-950 text-white">
          <Check className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-neutral-500">
          FiftyPro · Бронирование
        </p>
        <h3 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">
          Заявка на бронь принята
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-600">
          Спасибо, {confirmed.name}! Мы свяжемся с вами по телефону{" "}
          {confirmed.phone}, чтобы подтвердить бронирование столика.
        </p>

        <dl className="mt-8 grid gap-px border-y border-neutral-200 bg-neutral-200 sm:grid-cols-2">
          <div className="bg-white py-4 pr-4">
            <dt className={labelClassName}>Дата</dt>
            <dd className="mt-1.5 text-base tracking-tight">
              {formatDate(confirmed.date)}
            </dd>
          </div>
          <div className="bg-white py-4 sm:pl-4">
            <dt className={labelClassName}>Время</dt>
            <dd className="mt-1.5 text-base tracking-tight">
              {confirmed.time}
            </dd>
          </div>
          <div className="bg-white py-4 pr-4">
            <dt className={labelClassName}>Гостей</dt>
            <dd className="mt-1.5 text-base tracking-tight">
              {guestsLabel(confirmed.guests)}
            </dd>
          </div>
          <div className="bg-white py-4 sm:pl-4">
            <dt className={labelClassName}>Имя</dt>
            <dd className="mt-1.5 text-base tracking-tight">
              {confirmed.name}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex h-12 items-center justify-center bg-neutral-950 px-6 text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
          >
            Забронировать ещё
          </button>
          <a
            href="#menu"
            className="inline-flex h-12 items-center justify-center border border-neutral-300 px-6 text-[11px] uppercase tracking-[0.2em] text-neutral-950 transition-colors hover:border-neutral-950"
          >
            Смотреть меню
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-neutral-200 bg-white p-6 sm:p-8"
    >
      <div className="flex items-center gap-3">
        <CalendarCheck className="h-5 w-5 text-neutral-950" strokeWidth={1.5} />
        <p className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">
          Заявка на столик
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="reservation-date" className={labelClassName}>
            Дата
          </label>
          <Input
            id="reservation-date"
            name="date"
            type="date"
            min={today || undefined}
            value={date}
            onChange={(event) => setDate(event.target.value)}
            aria-invalid={Boolean(fieldErrors.date)}
            className={cn(inputClassName, fieldErrors.date && "border-red-500")}
          />
          {fieldErrors.date ? (
            <p className="mt-2 text-xs text-red-600">{fieldErrors.date}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="reservation-time" className={labelClassName}>
            Время
          </label>
          <Input
            id="reservation-time"
            name="time"
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            aria-invalid={Boolean(fieldErrors.time)}
            className={cn(inputClassName, fieldErrors.time && "border-red-500")}
          />
          {fieldErrors.time ? (
            <p className="mt-2 text-xs text-red-600">{fieldErrors.time}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="reservation-guests" className={labelClassName}>
            Гостей
          </label>
          <Input
            id="reservation-guests"
            name="guests"
            type="number"
            min={1}
            max={MAX_GUESTS}
            inputMode="numeric"
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
            aria-invalid={Boolean(fieldErrors.guests)}
            className={cn(
              inputClassName,
              fieldErrors.guests && "border-red-500"
            )}
          />
          {fieldErrors.guests ? (
            <p className="mt-2 text-xs text-red-600">{fieldErrors.guests}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="reservation-name" className={labelClassName}>
            Имя
          </label>
          <Input
            id="reservation-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Как к вам обращаться"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            className={cn(inputClassName, fieldErrors.name && "border-red-500")}
          />
          {fieldErrors.name ? (
            <p className="mt-2 text-xs text-red-600">{fieldErrors.name}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reservation-phone" className={labelClassName}>
            Телефон
          </label>
          <Input
            id="reservation-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+7 (999) 123-45-67"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            className={cn(
              inputClassName,
              fieldErrors.phone && "border-red-500"
            )}
          />
          {fieldErrors.phone ? (
            <p className="mt-2 text-xs text-red-600">{fieldErrors.phone}</p>
          ) : null}
        </div>
      </div>

      {formError ? (
        <p
          role="alert"
          className="mt-5 flex items-start gap-2 border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
        >
          <X className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
          {formError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex h-14 w-full items-center justify-center bg-neutral-950 px-6 text-[11px] uppercase tracking-[0.22em] text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Отправляем…" : "Забронировать столик"}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-neutral-500">
        Заявка не является окончательным подтверждением: мы перезвоним, чтобы
        согласовать время и количество гостей.
      </p>
    </form>
  );
}
