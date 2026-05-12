import API from "./api";

export async function getUsers() {
  const res = await API.get("/users");
  return res.data;
}

export async function createUser(user) {
  const res = await API.post("/users", user);
  return res.data;
}

export async function updateUser(id, user) {
  const res = await API.put(`/users/${id}`, user);
  return res.data;
}

export async function deleteUser(id) {
  await API.delete(`/users/${id}`);
}