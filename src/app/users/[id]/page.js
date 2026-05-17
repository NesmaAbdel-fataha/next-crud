import Link from "next/link";
import DeleteUserButton from "@/components/DeleteUserButton";
import { getUser } from "@/lib/api";

export const metadata = {
  title: "User Details",
  description: "View a single user.",
};

export const dynamic = "force-dynamic";

export default async function UserDetails({ params }) {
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

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <p className="text-uppercase text-primary fw-semibold small mb-1">
                User Details
              </p>
              <h1 className="fw-bold mb-0">{user.name}</h1>
            </div>
            <Link href="/users" className="btn btn-outline-secondary">
              Back
            </Link>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="mb-3">
                <span className="badge text-bg-primary">ID {user.id}</span>
              </div>
              <dl className="row mb-4">
                <dt className="col-sm-3 text-secondary">Name</dt>
                <dd className="col-sm-9">{user.name}</dd>
                <dt className="col-sm-3 text-secondary">Email</dt>
                <dd className="col-sm-9">{user.email}</dd>
              </dl>
              <div className="d-flex gap-2">
                <Link href={`/users/edit/${user.id}`} className="btn btn-primary">
                  Edit User
                </Link>
                <DeleteUserButton id={user.id} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
