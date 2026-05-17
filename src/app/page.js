
import Link from "next/link";

export const metadata = {
  title: "Home",
  description: "Users App dashboard.",
};

export default function Home() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
         
          <div className="d-flex flex-wrap gap-2">
            <Link href="/users" className="btn btn-primary btn-lg">
              View Users
            </Link>
            <Link href="/users/add" className="btn btn-outline-secondary btn-lg">
              Add User
            </Link>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
