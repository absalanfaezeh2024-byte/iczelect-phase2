"use server";

import { createOrder, type CreateOrderInput } from "@/lib/orders";

export async function submitOrderAction(data: CreateOrderInput) {
  return createOrder(data);
}
