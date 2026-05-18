"use server";

import { signIn, signOut } from "@/auth";

export async function signInWithGoogle() {
  await signIn("google", { redirectTo: "/users" });
}

export async function signOutUser() {
  await signOut({ redirectTo: "/" });
}
