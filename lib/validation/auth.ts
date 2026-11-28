import { z } from "zod";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s()-]+$/;

export type NormalizedIdentifier = {
  type: "email" | "phone";
  value: string;
};

export function normalizeIdentifier(raw: string): NormalizedIdentifier | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }

  if (trimmed.includes("@")) {
    if (!EMAIL_REGEX.test(trimmed)) {
      return null;
    }
    return { type: "email", value: trimmed.toLowerCase() };
  }

  if (!PHONE_ALLOWED_REGEX.test(trimmed)) {
    return null;
  }

  let digits = trimmed.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("8")) {
    digits = `7${digits.slice(1)}`;
  } else if (digits.length === 10) {
    digits = `7${digits}`;
  }

  if (digits.length < 11 || digits.length > 15) {
    return null;
  }

  return { type: "phone", value: `+${digits}` };
}

export function identifierKey(normalized: NormalizedIdentifier): string {
  return `${normalized.type}:${normalized.value}`;
}

export const authFormSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, "Введите телефон или email")
    .superRefine((value, ctx) => {
      if (!normalizeIdentifier(value)) {
        ctx.addIssue({
          code: "custom",
          message: "Введите корректный телефон или email",
        });
      }
    }),
  password: z
    .string()
    .min(1, "Введите пароль")
    .min(6, "Пароль должен содержать минимум 6 символов")
    .max(100, "Пароль слишком длинный"),
});

export type AuthFormValues = z.infer<typeof authFormSchema>;
