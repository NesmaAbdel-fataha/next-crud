
import Link from "next/link";

export const metadata = {
  title: "Home",
  description: "Users App dashboard.",
};

export default function Home() {
  return (
    <div className="container py-5">
      {/* Hero Section */}
      <div className="row align-items-center g-5 min-vh-75">
        <div className="col-lg-7 animate-slide-up">
          <p className="text-uppercase text-primary fw-semibold small mb-2 letter-spacing">
            User Management
          </p>
          <h1 className="display-4 fw-bold mb-3 lh-1">
            Manage Your Users <br className="d-none d-md-block" />
            <span className="text-primary">With Ease</span>
          </h1>
          <p className="text-secondary mb-4 fs-5" style={{ maxWidth: "540px" }}>
            A simple, fast, and modern CRUD application to create, read, update, and delete users.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <Link href="/users" className="btn btn-primary btn-lg px-4 transition-base shadow-sm">
              <span aria-hidden="true" className="me-2">📋</span>
              View Users
            </Link>
            <Link href="/users/add" className="btn btn-outline-primary btn-lg px-4 transition-base">
              <span aria-hidden="true" className="me-2">➕</span>
              Add User
            </Link>
          </div>
        </div>

        <div className="col-lg-5 animate-fade-in">
          <div className="card border-0 shadow-sm bg-primary bg-opacity-10 border-primary border-opacity-25">
            <div className="card-body p-4 text-center">
              <div className="mb-3" style={{ fontSize: "3rem" }} aria-hidden="true">👥</div>
              <h5 className="fw-bold mb-1">Quick Stats</h5>
              <p className="text-secondary small mb-3">Your user directory at a glance</p>
              <div className="d-flex justify-content-center gap-4">
                <div>
                  <div className="fs-3 fw-bold text-primary">∞</div>
                  <div className="small text-secondary">Users</div>
                </div>
                <div className="vr"></div>
                <div>
                  <div className="fs-3 fw-bold text-success">Active</div>
                  <div className="small text-secondary">Status</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="row g-4 mt-2">
        <div className="col-md-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="mb-3 fs-2" aria-hidden="true">🔍</div>
              <h5 className="fw-bold mb-2">View Users</h5>
              <p className="text-secondary small mb-0">
                Browse through all registered users in a clean, organized table.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="mb-3 fs-2" aria-hidden="true">✏️</div>
              <h5 className="fw-bold mb-2">Edit &amp; Update</h5>
              <p className="text-secondary small mb-0">
                Easily update user information with our simple form layout.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="mb-3 fs-2" aria-hidden="true">🗑️</div>
              <h5 className="fw-bold mb-2">Delete Users</h5>
              <p className="text-secondary small mb-0">
                Remove users safely with a friendly confirmation step.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
