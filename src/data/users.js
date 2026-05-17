export let users = [
  {
    id: 1,
    name: "Ahmed",
    email: "ahmed@test.com",
  },
  {
    id: 2,
    name: "Sara",
    email: "sara@test.com",
  },
  {
    id: 3,
    name: "mona",
    email: "mona@test.com",
  },
];

export function getAllUsers() {
  return users;
}

export function getUserById(id) {
  const userId = Number(id);

  if (!Number.isInteger(userId) || userId <= 0) {
    return null;
  }

  return users.find((user) => user.id === userId) || null;
}

export function addUserToStore({ name, email }) {
  const nextId = users.length > 0 ? Math.max(...users.map((user) => user.id)) + 1 : 1;
  const newUser = {
    id: nextId,
    name,
    email,
  };

  users.push(newUser);
  return newUser;
}

export function updateUserInStore(id, { name, email }) {
  const user = getUserById(id);

  if (!user) {
    return null;
  }

  user.name = name;
  user.email = email;
  return user;
}

export function deleteUserFromStore(id) {
  const userId = Number(id);

  if (!Number.isInteger(userId) || userId <= 0) {
    return false;
  }

  const index = users.findIndex((user) => user.id === userId);

  if (index === -1) {
    return false;
  }

  users.splice(index, 1);
  return true;
}
