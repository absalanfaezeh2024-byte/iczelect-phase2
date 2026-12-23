"use server";

import { prisma } from "./prisma";
import { getSession } from "./auth";

export type OrderItemInput = {
  productId: number;
  quantity: number;
  price: number;
};

export type CreateOrderInput = {
  customerName: string;
  mobile: string;
  address: string;
  city?: string;
  province?: string;
  postalCode?: string;
  items: OrderItemInput[];
};

export async function createOrder(data: CreateOrderInput) {
  if (!data.customerName || !data.mobile || !data.address) {
    return { error: "لطفاً تمام فیلدهای ضروری را پر کنید" };
  }

  if (!data.items || data.items.length === 0) {
    return { error: "سبد خرید خالی است" };
  }

  const total = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const orderNumber = `ORD-${Date.now().toString().slice(-8)}`;

  const session = await getSession();

  try {
    for (const item of data.items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) {
        return { error: `محصول با شناسه ${item.productId} یافت نشد` };
      }
      if (product.stock < item.quantity) {
        return { error: `موجودی «${product.name}» کافی نیست` };
      }
    }

    const order = await prisma.$transaction(async (tx) => {
      for (const item of data.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return tx.order.create({
        data: {
          orderNumber,
          userId: session?.id || null,
          customerName: data.customerName,
          mobile: data.mobile,
          address: data.address,
          city: data.city || null,
          province: data.province || null,
          postalCode: data.postalCode || null,
          total,
          status: "pending",
          items: {
            create: data.items.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
        include: { items: true },
      });
    });

    return { success: true, order: { id: order.id, orderNumber: order.orderNumber, total: order.total } };
  } catch (e) {
    console.error("Create order error:", e);
    return { error: "خطا در ثبت سفارش. لطفاً دوباره تلاش کنید." };
  }
}
