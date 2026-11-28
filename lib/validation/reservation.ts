import { z } from "zod";

const PHONE_ALLOWED_REGEX = /^[+\d\s()-]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

function isValidPhone(value: string): boolean {
  if (!PHONE_ALLOWED_REGEX.test(value)) {
    return false;
  }
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

export const MAX_GUESTS = 50;

export const reservationSchema = z.object({
  date: z
    .string()
    .trim()
    .min(1, "Выберите дату")
    .superRefine((value, ctx) => {
      if (!DATE_REGEX.test(value)) {
        ctx.addIssue({
          code: "custom",
          message: "Выберите корректную дату",
        });
        return;
      }

      const parsed = new Date(`${value}T00:00:00Z`);
      if (
        Number.isNaN(parsed.getTime()) ||
        parsed.toISOString().slice(0, 10) !== value
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Выберите корректную дату",
        });
        return;
      }

      if (value < todayUtc()) {
        ctx.addIssue({
          code: "custom",
          message: "Дата не может быть в прошлом",
        });
      }
    }),
  time: z
    .string()
    .trim()
    .min(1, "Выберите время")
    .superRefine((value, ctx) => {
      if (!TIME_REGEX.test(value)) {
        ctx.addIssue({
          code: "custom",
          message: "Выберите корректное время",
        });
      }
    }),
  guests: z.coerce
    .number()
    .int("Укажите целое число гостей")
    .min(1, "Укажите число гостей")
    .max(MAX_GUESTS, `Максимум ${MAX_GUESTS} гостей`),
  name: z
    .string()
    .trim()
    .min(1, "Введите имя")
    .min(2, "Введите имя")
    .max(100, "Имя слишком длинное"),
  phone: z
    .string()
    .trim()
    .min(1, "Введите телефон")
    .superRefine((value, ctx) => {
      if (!isValidPhone(value)) {
        ctx.addIssue({
          code: "custom",
          message: "Введите корректный телефон",
        });
      }
    }),
});

export type ReservationFormValues = z.infer<typeof reservationSchema>;
