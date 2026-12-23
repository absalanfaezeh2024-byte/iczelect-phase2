"use server";

import { registerUser, loginUser, setSession, clearSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function registerAction(formData: FormData) {
  const mobile = String(formData.get("mobile") || "").trim();
  const password = String(formData.get("password") || "");
  const name = String(formData.get("name") || "").trim();

  if (!mobile || !password) {
    return { error: "شماره موبایل و رمز عبور الزامی است" };
  }

  const result = await registerUser(mobile, password, name || undefined);
  if (result.error) {
    return { error: result.error };
  }

  if (result.user) {
    await setSession(result.user.id);
  }

  redirect("/");
}

export async function loginAction(formData: FormData) {
  const mobile = String(formData.get("mobile") || "").trim();
  const password = String(formData.get("password") || "");

  if (!mobile || !password) {
    return { error: "شماره موبایل و رمز عبور الزامی است" };
  }

  const result = await loginUser(mobile, password);
  if (result.error) {
    return { error: result.error };
  }

  if (result.user) {
    await setSession(result.user.id);
  }

  redirect("/");
}

export async function logoutAction() {
  await clearSession();
  redirect("/login");
}
