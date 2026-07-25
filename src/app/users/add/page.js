import { addUser } from "@/actions/usersActions";
import UserForm from "@/components/UserForm";
import Link from "next/link";

export const metadata = {
  title: "Add User",
  description: "Add a new user.",
};

export default function AddUserPage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-7 animate-slide-up">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
            <div>
              <p className="text-uppercase text-primary fw-semibold small mb-1">
                Create
              </p>
              <h1 className="fw-bold mb-0">Add User</h1>
              <p className="text-secondary small mt-1 mb-0">
                Fill in the details below to add a new user.
              </p>
            </div>
            <Link href="/users" className="btn btn-outline-secondary transition-base">
              <span aria-hidden="true" className="me-1">←</span>
              Back
            </Link>
          </div>

          <UserForm action={addUser} buttonText="Add User" />
        </div>
      </div>
    </div>
  );
}
