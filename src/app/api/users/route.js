import { addUserToStore, getAllUsers } from "@/data/users";
import { NextResponse } from "next/server";

// GET USERS
export async function GET() {
  return NextResponse.json(getAllUsers());
}

// ADD USER
export async function POST(req) {
  const body = await req.json();
  const newUser = addUserToStore({
    name: body.name,
    email: body.email,
  });

  return NextResponse.json(newUser, {
    status: 201,
  });
}
