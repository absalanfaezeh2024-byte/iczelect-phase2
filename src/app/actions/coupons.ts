"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createCouponAction(formData: FormData) {
  const code = String(formData.get("code") || "").trim().toUpperCase();
  const type = String(formData.get("type") || "percent");
  const value = Number(formData.get("value") || 0);
  const maxUses = Number(formData.get("maxUses") || 100);
  if (!code || !value) return { error: "کد و مقدار تخفیف الزامی است" };
  try {
    const existing = await prisma.coupon.findUnique({ where: { code } });
    if (existing) return { error: "این کد قبلاً وجود دارد" };
    await prisma.coupon.create({
      data: { code, type: type === "fixed" ? "fixed" : "percent", value, maxUses, isActive: true },
    });
    revalidatePath("/admin/coupons");
    return { success: true };
  } catch (e) {
    return { error: "خطا در ساخت کد تخفیف" };
  }
}

export async function deleteCouponAction(id: number) {
  try {
    await prisma.coupon.delete({ where: { id } });
    revalidatePath("/admin/coupons");
    return { success: true };
  } catch (e) {
    return { error: "خطا در حذف کد" };
  }
}

export async function validateCouponAction(code: string, total: number) {
  const coupon = await prisma.coupon.findUnique({ where: { code: code.trim().toUpperCase() } });
  if (!coupon || !coupon.isActive) return { error: "کد تخفیف معتبر نیست" };
  if (coupon.expiresAt && coupon.expiresAt < new Date()) return { error: "کد تخفیف منقضی شده است" };
  if (coupon.usedCount >= coupon.maxUses) return { error: "ظرفیت استفاده از این کد تمام شده" };
  let discount = 0;
  if (coupon.type === "percent") discount = Math.floor((total * coupon.value) / 100);
  else discount = Math.min(coupon.value, total);
  return { success: true, discount, code: coupon.code, type: coupon.type, value: coupon.value };
}
