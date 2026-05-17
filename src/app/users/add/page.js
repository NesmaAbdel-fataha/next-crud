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
        <div className="col-lg-7">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <p className="text-uppercase text-primary fw-semibold small mb-1">
                Create
              </p>
              <h1 className="fw-bold mb-0">Add User</h1>
            </div>
            <Link href="/users" className="btn btn-outline-secondary">
              Back
            </Link>
          </div>

          <UserForm action={addUser} buttonText="Add User" />
        </div>
      </div>
    </div>
  );
}
