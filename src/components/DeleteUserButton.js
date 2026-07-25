"use client";

import { useState, useTransition } from "react";
import { deleteUser } from "@/actions/usersActions";

export default function DeleteUserButton({ id, userName }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      await deleteUser(id);
    });
    setShowConfirm(false);
  };

  return (
    <>
      <button
        type="button"
        className="btn btn-outline-danger btn-sm transition-base"
        onClick={() => setShowConfirm(true)}
        disabled={isPending}
        aria-label={userName ? `Delete ${userName}` : "Delete user"}
      >
        {isPending ? (
          <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
        ) : (
          "Delete"
        )}
      </button>

      {/* Confirmation Backdrop */}
      {showConfirm && (
        <div
          className="modal-backdrop fade show"
          style={{ zIndex: 1040 }}
          onClick={() => setShowConfirm(false)}
          aria-hidden="true"
        />
      )}

      {/* Confirmation Modal */}
      <div
        className={`modal fade ${showConfirm ? "show d-block" : ""}`}
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-confirm-label"
        style={{ zIndex: 1050 }}
      >
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content border-0 shadow-lg">
            <div className="modal-body text-center py-4">
              <div className="mb-3" style={{ fontSize: "2.5rem" }} aria-hidden="true">🗑️</div>
              <h5 className="fw-bold mb-2" id="delete-confirm-label">
                {userName ? `Delete "${userName}"?` : "Delete user?"}
              </h5>
              <p className="text-secondary small mb-0">
                This action cannot be undone.
              </p>
            </div>
            <div className="modal-footer justify-content-center border-0 pt-0 pb-4 gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary transition-base"
                onClick={() => setShowConfirm(false)}
                disabled={isPending}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger transition-base shadow-sm"
                onClick={handleDelete}
                disabled={isPending}
                aria-label={isPending ? "Deleting..." : "Confirm delete"}
              >
                {isPending ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
