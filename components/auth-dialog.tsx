"use client";

import { useEffect, useState, type FormEvent } from "react";
import { LogIn, UserPlus, X } from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "@/components/auth-provider";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { authFormSchema } from "@/lib/validation/auth";

type Mode = "login" | "register";

type FieldErrors = {
  identifier?: string;
  password?: string;
};

export function AuthDialog({
  onOpenChange,
}: {
  onOpenChange: (open: boolean) => void;
}) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<Mode>("login");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  function switchMode(nextMode: Mode) {
    setMode(nextMode);
    setFieldErrors({});
    setFormError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const parsed = authFormSchema.safeParse({ identifier, password });
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        identifier: flat.identifier?.[0],
        password: flat.password?.[0],
      });
      return;
    }

    setIsSubmitting(true);
    const result =
      mode === "login" ? await login(parsed.data) : await register(parsed.data);
    setIsSubmitting(false);

    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    toast.success(mode === "login" ? "Вы вошли в аккаунт" : "Аккаунт создан", {
      description:
        mode === "register"
          ? "Добро пожаловать в FiftyPro."
          : "Рады видеть вас снова.",
    });
    onOpenChange(false);
  }

  const isLogin = mode === "login";

  return (
    <div
      className="fixed inset-0 z-[70] flex items-stretch justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={isLogin ? "Вход в аккаунт" : "Регистрация"}
    >
      <button
        type="button"
        aria-label="Закрыть окно входа"
        onClick={() => onOpenChange(false)}
        className="absolute inset-0 h-full w-full animate-in fade-in bg-neutral-950/40 duration-300"
      />

      <div className="relative flex w-full flex-col overflow-y-auto bg-white text-neutral-950 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-300 sm:max-w-md sm:rounded-none">
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-5 py-5 sm:px-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">
              FiftyPro
            </p>
            <h2 className="mt-1 text-2xl font-medium tracking-tight">
              {isLogin ? "Вход" : "Регистрация"}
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

        <div className="grid grid-cols-2 border-b border-neutral-200 text-[11px] uppercase tracking-[0.2em]">
          <button
            type="button"
            role="tab"
            aria-selected={isLogin}
            onClick={() => switchMode("login")}
            className={cn(
              "flex h-12 items-center justify-center gap-2 transition-colors",
              isLogin
                ? "bg-neutral-950 text-white"
                : "bg-white text-neutral-500 hover:text-neutral-950"
            )}
          >
            <LogIn className="h-4 w-4" strokeWidth={1.5} />
            Вход
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isLogin}
            onClick={() => switchMode("register")}
            className={cn(
              "flex h-12 items-center justify-center gap-2 transition-colors",
              !isLogin
                ? "bg-neutral-950 text-white"
                : "bg-white text-neutral-500 hover:text-neutral-950"
            )}
          >
            <UserPlus className="h-4 w-4" strokeWidth={1.5} />
            Регистрация
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="px-5 py-6 sm:px-6">
          <div className="space-y-5">
            <div>
              <label
                htmlFor="auth-identifier"
                className="text-[10px] uppercase tracking-[0.22em] text-neutral-500"
              >
                Телефон или email
              </label>
              <Input
                id="auth-identifier"
                name="identifier"
                type="text"
                autoComplete="username"
                inputMode="text"
                placeholder="+7 (999) 123-45-67 или mail@fiftypro.ru"
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
                aria-invalid={Boolean(fieldErrors.identifier)}
                className={cn(
                  "mt-2 h-12 rounded-none border-neutral-300 bg-white px-3 text-base tracking-tight shadow-none focus-visible:border-neutral-950 focus-visible:ring-0 focus-visible:ring-offset-0",
                  fieldErrors.identifier && "border-red-500"
                )}
              />
              {fieldErrors.identifier ? (
                <p className="mt-2 text-xs text-red-600">
                  {fieldErrors.identifier}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="text-[10px] uppercase tracking-[0.22em] text-neutral-500"
              >
                Пароль
              </label>
              <Input
                id="auth-password"
                name="password"
                type="password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                placeholder="Минимум 6 символов"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={Boolean(fieldErrors.password)}
                className={cn(
                  "mt-2 h-12 rounded-none border-neutral-300 bg-white px-3 text-base tracking-tight shadow-none focus-visible:border-neutral-950 focus-visible:ring-0 focus-visible:ring-offset-0",
                  fieldErrors.password && "border-red-500"
                )}
              />
              {fieldErrors.password ? (
                <p className="mt-2 text-xs text-red-600">
                  {fieldErrors.password}
                </p>
              ) : null}
            </div>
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
              ? "Подождите…"
              : isLogin
                ? "Войти"
                : "Создать аккаунт"}
          </button>

          <p className="mt-4 text-center text-xs leading-relaxed text-neutral-500">
            {isLogin ? "Нет аккаунта? " : "Уже есть аккаунт? "}
            <button
              type="button"
              onClick={() => switchMode(isLogin ? "register" : "login")}
              className="text-neutral-950 underline underline-offset-4 transition-colors hover:text-neutral-600"
            >
              {isLogin ? "Зарегистрируйтесь" : "Войдите"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
