import Link from "next/link";
import { updateUser } from "@/actions/usersActions";
import UserForm from "@/components/UserForm";
import { getUser } from "@/lib/api";

export const metadata = {
  title: "Edit User",
  description: "Update an existing user.",
};

export const dynamic = "force-dynamic";

export default async function EditUserPage({ params }) {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning" role="alert">
          User not found.
        </div>
        <Link href="/users" className="btn btn-primary">
          Back to Users
        </Link>
      </div>
    );
  }

  const updateUserById = updateUser.bind(null, id);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <p className="text-uppercase text-primary fw-semibold small mb-1">
                Update
              </p>
              <h1 className="fw-bold mb-0">Edit User</h1>
            </div>
            <Link href="/users" className="btn btn-outline-secondary">
              Back
            </Link>
          </div>

          <UserForm action={updateUserById} buttonText="Update User" user={user} />
        </div>
      </div>
    </div>
  );
}
