export default function UserForm({ action, buttonText, user }) {
  return (
    <form action={action} className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <div className="mb-3">
          <label htmlFor="name" className="form-label fw-semibold">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="form-control"
            placeholder="Enter user name"
            defaultValue={user?.name || ""}
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="form-label fw-semibold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="text"
            inputMode="email"
            className="form-control"
            placeholder="Enter user email"
            defaultValue={user?.email || ""}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          {buttonText}
        </button>
      </div>
    </form>
  );
}
