import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" href="/">
          Users App
        </Link>

        <div className="navbar-nav flex-row gap-3">
          <Link className="nav-link" href="/">
            Home
          </Link>
          <Link className="nav-link" href="/users">
            Users
          </Link>
          <Link className="btn btn-primary btn-sm" href="/users/add">
            Add User
          </Link>
        </div>
      </div>
    </nav>
  );
}
