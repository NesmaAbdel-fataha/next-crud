"use server";

import {
  addUserToStore,
  deleteUserFromStore,
  updateUserInStore,
} from "@/data/users";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function addUser(formData) {
  const name = formData.get("name");
  const email = formData.get("email");

  addUserToStore({ name, email });

  revalidatePath("/users");
  redirect("/users");
}

export async function updateUser(id, formData) {
  const name = formData.get("name");
  const email = formData.get("email");

  updateUserInStore(id, { name, email });

  revalidatePath("/users");
  revalidatePath(`/users/${id}`);
  redirect("/users");
}

export async function deleteUser(id) {
  deleteUserFromStore(id);

  revalidatePath("/users");
  redirect("/users");
}
