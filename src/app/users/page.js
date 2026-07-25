import Link from "next/link";
import DeleteUserButton from "@/components/DeleteUserButton";
import { getUsers } from "@/lib/api";

export const metadata = {
  title: "Users",
  description: "View all users.",
};

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  const users = await getUsers() || [];

  return (
    <div className="container py-5">
      {/* Page Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 animate-fade-in">
        <div>
          <p className="text-uppercase text-primary fw-semibold small mb-1">
            Directory
          </p>
          <h1 className="fw-bold mb-0">Users</h1>
          <p className="text-secondary small mt-1 mb-0">
            {users.length} {users.length === 1 ? "user" : "users"} total
          </p>
        </div>
        <Link href="/users/add" className="btn btn-primary transition-base shadow-sm">
          <span aria-hidden="true" className="me-1">+</span>
          Add User
        </Link>
      </div>

      {/* Users Table / Card List */}
      {users.length > 0 ? (
        <div className="card border-0 shadow-sm animate-slide-up">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0 table-responsive-card">
                <thead className="table-dark" style={{ position: "sticky", top: 0, zIndex: 1 }}>
                  <tr>
                    <th scope="col" style={{ width: "80px" }}>ID</th>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col" className="text-end" style={{ width: "240px" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, index) => (
                    <tr key={user.id} style={{ animationDelay: `${index * 0.05}s` }} className="animate-fade-in">
                      <td className="fw-semibold" data-label="ID">
                        <span className="badge text-bg-secondary">{user.id}</span>
                      </td>
                      <td data-label="Name">
                        <span className="fw-medium">{user.name}</span>
                      </td>
                      <td data-label="Email">
                        <span className="text-secondary">{user.email}</span>
                      </td>
                      <td data-label="Actions">
                        <div className="d-flex justify-content-end gap-2">
                          <Link
                            href={`/users/${user.id}`}
                            className="btn btn-outline-secondary btn-sm transition-base"
                            aria-label={`View details for ${user.name}`}
                          >
                            Details
                          </Link>
                          <Link
                            href={`/users/edit/${user.id}`}
                            className="btn btn-outline-primary btn-sm transition-base"
                            aria-label={`Edit ${user.name}`}
                          >
                            Edit
                          </Link>
                          <DeleteUserButton id={user.id} userName={user.name} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="card border-0 shadow-sm animate-fade-in">
          <div className="card-body text-center py-5">
            <div className="mb-3" style={{ fontSize: "3rem" }} aria-hidden="true">📭</div>
            <h4 className="fw-bold mb-2">No Users Yet</h4>
            <p className="text-secondary mb-4">
              Get started by adding your first user to the directory.
            </p>
            <Link href="/users/add" className="btn btn-primary transition-base">
              <span aria-hidden="true" className="me-1">+</span>
              Add Your First User
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
