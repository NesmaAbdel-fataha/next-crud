import {
  deleteUserFromStore,
  getUserById,
  updateUserInStore,
} from "@/data/users";
import { NextResponse } from "next/server";

// GET USER BY ID
export async function GET(req, { params }) {
  const { id } = await params;
  const userId = Number(id);

  if (!Number.isInteger(userId) || userId <= 0) {
    return NextResponse.json(
      { message: "Invalid user id" },
      { status: 400 }
    );
  }

  const user = getUserById(userId);

  if (!user) {
    return NextResponse.json(
      { message: "User not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(user);
}

// DELETE USER
export async function DELETE(req, { params }) {
  const { id } = await params;
  const userId = Number(id);

  if (!Number.isInteger(userId) || userId <= 0) {
    return NextResponse.json(
      { message: "Invalid user id" },
      { status: 400 }
    );
  }

  const deleted = deleteUserFromStore(userId);

  if (!deleted) {
    return NextResponse.json(
      { message: "User not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    message: "Deleted Successfully",
  });
}

// UPDATE USER
export async function PUT(req, { params }) {
  const { id } = await params;
  const userId = Number(id);

  if (!Number.isInteger(userId) || userId <= 0) {
    return NextResponse.json(
      { message: "Invalid user id" },
      { status: 400 }
    );
  }

  const body = await req.json();

  const user = updateUserInStore(userId, {
    name: body.name,
    email: body.email,
  });

  if (!user) {
    return NextResponse.json(
      { message: "User not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(user);
}
