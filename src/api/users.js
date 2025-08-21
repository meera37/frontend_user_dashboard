import api from "./axios";

// Fetch all users 
export const getUsers = async () => {
  const response = await api.get("/users", {
    params: { deleted: false },
  });
  return response.data.data; 
};

// Add a new user
export const addUser = async (userData) => {
  const response = await api.post("/users", userData);
  return response.data;
};

// Update user
export const updateUser = async (id, userData) => {
  const response = await api.patch(`/users/${id}`, userData);
  return response.data;
};

// Soft delete user
export const softDeleteUser = async (id) => {
  const response = await api.patch(`/users/${id}`, { deleted: true });
  return response.data;
};

