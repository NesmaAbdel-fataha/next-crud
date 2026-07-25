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

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-7 animate-slide-up">
          {/* Header */}
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
            <div>
              <p className="text-uppercase text-primary fw-semibold small mb-1">
                User Details
              </p>
              <h1 className="fw-bold mb-0">{user.name}</h1>
            </div>
            <Link href="/users" className="btn btn-outline-secondary transition-base">
              <span aria-hidden="true" className="me-1">←</span>
              Back
            </Link>
          </div>

          {/* User Info Card */}
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom">
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 text-primary"
                  style={{ width: "56px", height: "56px", fontSize: "1.5rem" }}
                  aria-hidden="true"
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h5 className="fw-bold mb-1">{user.name}</h5>
                  <span className="badge text-bg-primary">ID #{user.id}</span>
                </div>
              </div>

              <dl className="row mb-0">
                <dt className="col-sm-3 text-secondary d-flex align-items-center gap-1 mb-2 mb-sm-0">
                  <span aria-hidden="true">👤</span> Name
                </dt>
                <dd className="col-sm-9 fw-medium mb-3 mb-sm-2">{user.name}</dd>
                <dt className="col-sm-3 text-secondary d-flex align-items-center gap-1 mb-2 mb-sm-0">
                  <span aria-hidden="true">📧</span> Email
                </dt>
                <dd className="col-sm-9 fw-medium mb-0">{user.email}</dd>
              </dl>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="d-flex gap-2 mt-4">
            <Link
              href={`/users/edit/${user.id}`}
              className="btn btn-primary transition-base shadow-sm"
            >
              <span aria-hidden="true" className="me-1">✏️</span>
              Edit User
            </Link>
            <DeleteUserButton id={user.id} userName={user.name} />
          </div>
        </div>
      </div>
    </div>
  );
}
