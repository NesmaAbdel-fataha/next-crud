"use client";

import { useActionState } from "react";

export default function UserForm({ action, buttonText, user }) {
  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      await action(formData);
      return { success: true, message: `${buttonText} successful!` };
    },
    { success: false, message: "" }
  );

  return (
    <form action={formAction} className="card border-0 shadow-sm">
      <div className="card-body p-4">
        {/* Success Feedback */}
        {state?.success && (
          <div className="alert alert-success d-flex align-items-center gap-2 py-2 mb-3" role="alert">
            <span aria-hidden="true">✅</span>
            <span>{state.message}</span>
          </div>
        )}

        {/* Name Field */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label fw-semibold">
            <span aria-hidden="true" className="me-1">👤</span>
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
            disabled={isPending}
            aria-label="User name"
          />
        </div>

        {/* Email Field */}
        <div className="mb-4">
          <label htmlFor="email" className="form-label fw-semibold">
            <span aria-hidden="true" className="me-1">📧</span>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            className="form-control"
            placeholder="Enter user email"
            defaultValue={user?.email || ""}
            required
            disabled={isPending}
            aria-label="User email"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-primary transition-base shadow-sm"
          disabled={isPending}
          aria-label={isPending ? `${buttonText}...` : buttonText}
        >
          {isPending ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              {buttonText}...
            </>
          ) : (
            <>
              <span aria-hidden="true" className="me-1">{user ? "✏️" : "➕"}</span>
              {buttonText}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
