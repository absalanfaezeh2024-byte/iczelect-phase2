"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function slugify(text: string) {
  return text.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^\w\u0600-\u06FF-]/g, "").slice(0, 80) || `product-${Date.now()}`;
}

export async function createProductAction(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const price = Number(formData.get("price") || 0);
  const stock = Number(formData.get("stock") || 0);
  const category = String(formData.get("category") || "battery");
  const description = String(formData.get("description") || "");

  if (!name || !price) return { error: "نام و قیمت الزامی است" };

  const categoryMap: Record<string, string> = {
    battery: "باتری شارژی",
    charger: "شارژر و آداپتور",
    parts: "قطعات الکترونیکی",
    accessories: "لوازم جانبی",
  };

  try {
    const product = await prisma.product.create({
      data: {
        name,
        slug: slugify(name) + "-" + Date.now().toString().slice(-4),
        price,
        stock,
        category: categoryMap[category] || category,
        categorySlug: category,
        description,
        specs: "[]",
        image: null,
      },
    });
    revalidatePath("/admin/products");
    revalidatePath("/products");
    return { success: true, id: product.id };
  } catch (e) {
    console.error(e);
    return { error: "خطا در ذخیره محصول" };
  }
}

export async function updateProductAction(id: number, formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const price = Number(formData.get("price") || 0);
  const stock = Number(formData.get("stock") || 0);
  const description = String(formData.get("description") || "");
  if (!name || !price) return { error: "نام و قیمت الزامی است" };
  try {
    await prisma.product.update({ where: { id }, data: { name, price, stock, description } });
    revalidatePath("/admin/products");
    revalidatePath("/products");
    return { success: true };
  } catch (e) {
    return { error: "خطا در ویرایش محصول" };
  }
}

export async function deleteProductAction(id: number) {
  try {
    await prisma.product.delete({ where: { id } });
    revalidatePath("/admin/products");
    revalidatePath("/products");
    return { success: true };
  } catch (e) {
    return { error: "خطا در حذف محصول" };
  }
}
