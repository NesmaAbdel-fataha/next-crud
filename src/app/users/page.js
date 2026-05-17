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
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <p className="text-uppercase text-primary fw-semibold small mb-1">
            Directory
          </p>
          <h1 className="fw-bold mb-0">Users</h1>
        </div>
        <Link href="/users/add" className="btn btn-primary">
          Add User
        </Link>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-dark">
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col" className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="fw-semibold">{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <div className="d-flex justify-content-end gap-2">
                        <Link href={`/users/${user.id}`} className="btn btn-outline-secondary btn-sm">
                          Details
                        </Link>
                        <Link href={`/users/edit/${user.id}`} className="btn btn-outline-primary btn-sm">
                          Edit
                        </Link>
                        <DeleteUserButton id={user.id} />
                      </div>
                    </td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center text-secondary py-5">
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
