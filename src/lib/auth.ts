import { prisma } from "./prisma";
import { cookies } from "next/headers";
import crypto from "crypto";

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password + "icz-salt-2024").digest("hex");
}

export async function registerUser(mobile: string, password: string, name?: string) {
  const existing = await prisma.user.findUnique({ where: { mobile } });
  if (existing) {
    return { error: "این شماره موبایل قبلاً ثبت شده است" };
  }

  if (password.length < 6) {
    return { error: "رمز عبور باید حداقل ۶ کاراکتر باشد" };
  }

  const user = await prisma.user.create({
    data: {
      mobile,
      password: hashPassword(password),
      name: name || null,
    },
  });

  return { user: { id: user.id, mobile: user.mobile, name: user.name } };
}

export async function loginUser(mobile: string, password: string) {
  const user = await prisma.user.findUnique({ where: { mobile } });
  if (!user) {
    return { error: "شماره موبایل یا رمز عبور اشتباه است" };
  }

  if (user.password !== hashPassword(password)) {
    return { error: "شماره موبایل یا رمز عبور اشتباه است" };
  }

  return { user: { id: user.id, mobile: user.mobile, name: user.name } };
}

export async function setSession(userId: number) {
  const cookieStore = await cookies();
  cookieStore.set("icz_session", String(userId), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
}

export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get("icz_session");
  if (!session?.value) return null;

  const userId = Number(session.value);
  if (!userId) return null;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, mobile: true, name: true },
  });

  return user;
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete("icz_session");
}
