import { getAllUsers, getUserById } from "@/data/users";

export async function getUsers() {
  return getAllUsers();
}

export async function getUser(id) {
  return getUserById(id);
}
