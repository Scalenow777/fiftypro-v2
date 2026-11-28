import { NextResponse, type NextRequest } from "next/server";

import { isDatabaseAvailable } from "@/lib/db";
import { createReservation } from "@/lib/models";
import { reservationSchema } from "@/lib/validation/reservation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = reservationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Проверьте введённые данные",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (!(await isDatabaseAvailable())) {
    return NextResponse.json(
      { error: "Бронирование временно недоступно. Попробуйте позже." },
      { status: 503 }
    );
  }

  try {
    const reservation = await createReservation({
      id: crypto.randomUUID(),
      ...parsed.data,
    });

    return NextResponse.json({ reservation }, { status: 201 });
  } catch (error) {
    console.error("Ошибка создания брони:", error);
    return NextResponse.json(
      { error: "Не удалось отправить заявку. Попробуйте позже." },
      { status: 500 }
    );
  }
}
