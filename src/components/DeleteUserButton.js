import { deleteUser } from "@/actions/usersActions";

export default function DeleteUserButton({ id }) {
  const deleteUserById = deleteUser.bind(null, id);

  return (
    <form action={deleteUserById} className="d-inline">
      <button type="submit" className="btn btn-outline-danger btn-sm">
        Delete
      </button>
    </form>
  );
}
