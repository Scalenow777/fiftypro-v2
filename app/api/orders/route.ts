import { NextResponse, type NextRequest } from "next/server";

import { isDatabaseAvailable } from "@/lib/db";
import { createOrder, getOrdersByUser } from "@/lib/models";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";
import { checkoutSchema } from "@/lib/validation/order";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function generateOrderNumber(): string {
  const now = new Date();
  const date = [
    String(now.getUTCFullYear()).slice(-2),
    String(now.getUTCMonth() + 1).padStart(2, "0"),
    String(now.getUTCDate()).padStart(2, "0"),
  ].join("");
  const random = Math.floor(1000 + Math.random() * 9000);
  return `FP-${date}-${random}`;
}

function getUserId(request: NextRequest): string | null {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  return token ? verifySessionToken(token) : null;
}

export async function GET(request: NextRequest) {
  const userId = getUserId(request);

  if (!userId || !(await isDatabaseAvailable())) {
    return NextResponse.json({ orders: [] });
  }

  const orders = await getOrdersByUser(userId).catch(() => []);

  return NextResponse.json({ orders });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Проверьте введённые данные", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  if (!(await isDatabaseAvailable())) {
    return NextResponse.json(
      { error: "Оформление заказа временно недоступно. Попробуйте позже." },
      { status: 503 }
    );
  }

  const { name, phone, deliveryMethod, address, items } = parsed.data;
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  try {
    const order = await createOrder({
      id: crypto.randomUUID(),
      number: generateOrderNumber(),
      userId: getUserId(request) ?? undefined,
      customerName: name,
      phone,
      deliveryMethod,
      address: deliveryMethod === "delivery" ? address : undefined,
      items,
      total,
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error("Ошибка создания заказа:", error);
    return NextResponse.json(
      { error: "Не удалось оформить заказ. Попробуйте позже." },
      { status: 500 }
    );
  }
}
