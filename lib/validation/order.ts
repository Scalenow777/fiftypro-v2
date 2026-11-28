import { z } from "zod";

const PHONE_ALLOWED_REGEX = /^[+\d\s()-]+$/;

function isValidPhone(value: string): boolean {
  if (!PHONE_ALLOWED_REGEX.test(value)) {
    return false;
  }
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export const orderItemSchema = z.object({
  name: z.string().trim().min(1, "Некорректное название блюда").max(200),
  price: z.number().int().nonnegative().max(1_000_000),
  quantity: z.number().int().min(1).max(999),
});

export const deliveryMethodSchema = z.enum(["delivery", "pickup"]);

export const checkoutSchema = z
  .object({
    name: z
      .string()
      .trim()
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
    deliveryMethod: deliveryMethodSchema,
    address: z.string().trim().max(300, "Адрес слишком длинный").optional(),
    items: z.array(orderItemSchema).min(1, "Корзина пуста"),
  })
  .superRefine((data, ctx) => {
    if (data.deliveryMethod === "delivery") {
      if (!data.address || data.address.length < 5) {
        ctx.addIssue({
          code: "custom",
          path: ["address"],
          message: "Укажите адрес доставки",
        });
      }
    }
  });

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
export type OrderItemValues = z.infer<typeof orderItemSchema>;
