import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const coupons = await prisma.coupon.findMany({ orderBy: { id: "desc" } });
  return NextResponse.json(coupons);
}
