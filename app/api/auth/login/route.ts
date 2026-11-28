import { NextResponse, type NextRequest } from "next/server";

import { isDatabaseAvailable } from "@/lib/db";
import { getUserById, toPublicUser } from "@/lib/models";
import { setSessionCookie, verifyPassword } from "@/lib/auth";
import {
  authFormSchema,
  identifierKey,
  normalizeIdentifier,
} from "@/lib/validation/auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = authFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Проверьте введённые данные", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const normalized = normalizeIdentifier(parsed.data.identifier);
  if (!normalized) {
    return NextResponse.json(
      { error: "Введите корректный телефон или email" },
      { status: 400 }
    );
  }

  if (!(await isDatabaseAvailable())) {
    return NextResponse.json(
      { error: "Сервис аккаунтов временно недоступен. Попробуйте позже." },
      { status: 503 }
    );
  }

  const user = await getUserById(identifierKey(normalized)).catch(() => null);

  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return NextResponse.json(
      { error: "Неверный телефон, email или пароль" },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ user: toPublicUser(user) });
  setSessionCookie(response, user.id);
  return response;
}
