import Link from "next/link";
import AuthButton from "@/components/AuthButton";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container flex-wrap gap-3">
        <Link className="navbar-brand fw-bold" href="/">
          Users App
        </Link>

        <div className="d-flex align-items-center gap-3 flex-wrap">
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
          <AuthButton />
        </div>
      </div>
    </nav>
  );
}
