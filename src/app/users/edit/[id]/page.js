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
        <div className="alert alert-warning d-flex align-items-center gap-2" role="alert">
          <span aria-hidden="true">⚠️</span>
          <span>User not found.</span>
        </div>
        <Link href="/users" className="btn btn-primary transition-base">
          <span aria-hidden="true" className="me-1">←</span>
          Back to Users
        </Link>
      </div>
    );
  }

  const updateUserById = updateUser.bind(null, id);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-7 animate-slide-up">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
            <div>
              <p className="text-uppercase text-primary fw-semibold small mb-1">
                Update
              </p>
              <h1 className="fw-bold mb-0">Edit User</h1>
              <p className="text-secondary small mt-1 mb-0">
                Update the details for <strong>{user.name}</strong>.
              </p>
            </div>
            <Link href="/users" className="btn btn-outline-secondary transition-base">
              <span aria-hidden="true" className="me-1">←</span>
              Back
            </Link>
          </div>

          <UserForm action={updateUserById} buttonText="Update User" user={user} />
        </div>
      </div>
    </div>
  );
}
