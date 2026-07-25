import { auth } from "@/auth";
import { signInWithGoogle, signOutUser } from "@/actions/authActions";

export default async function AuthButton() {
  const session = await auth();

  if (!session?.user) {
    return (
      <form action={signInWithGoogle}>
        <button type="submit" className="btn btn-outline-light btn-sm transition-base">
          <span aria-hidden="true" className="me-1">🔑</span>
          Sign in with Google
        </button>
      </form>
    );
  }

  return (
    <div className="d-flex align-items-center gap-2">
      <span className="navbar-text small text-white-50 d-flex align-items-center gap-1">
        <span aria-hidden="true" className="fs-6">👤</span>
        {session.user.name || session.user.email}
      </span>
      <form action={signOutUser}>
        <button type="submit" className="btn btn-outline-light btn-sm transition-base">
          Sign out
        </button>
      </form>
    </div>
  );
}
