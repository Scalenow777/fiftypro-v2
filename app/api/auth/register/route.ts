import { NextResponse, type NextRequest } from "next/server";

import { isDatabaseAvailable } from "@/lib/db";
import { createUser, getUserById, toPublicUser } from "@/lib/models";
import { hashPassword, setSessionCookie } from "@/lib/auth";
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

  const id = identifierKey(normalized);

  try {
    const existing = await getUserById(id);
    if (existing) {
      return NextResponse.json(
        { error: "Аккаунт с таким телефоном или email уже существует" },
        { status: 409 }
      );
    }

    const user = await createUser({
      id,
      identifier: normalized.value,
      type: normalized.type,
      passwordHash: hashPassword(parsed.data.password),
    });

    const response = NextResponse.json(
      { user: toPublicUser(user) },
      { status: 201 }
    );
    setSessionCookie(response, user.id);
    return response;
  } catch (error) {
    if (
      (error as { name?: string }).name === "ConditionalCheckFailedException"
    ) {
      return NextResponse.json(
        { error: "Аккаунт с таким телефоном или email уже существует" },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Не удалось создать аккаунт. Попробуйте позже." },
      { status: 500 }
    );
  }
}
