
import api from "./axiosInstance";

// Get all users
export const getAllUsers = async () => {
  const response = await api.get("/api/v1/users");
  return response.data;
};

// Get user by ID
export const getUserById = async (userId: number | string) => {
  const response = await api.get(`/api/v1/users/${userId}`);
  return response.data;
};

// Get user by email
export const getUserByEmail = async (email: string) => {
  const response = await api.get(
    `/api/v1/users/email/${encodeURIComponent(email)}`
  );
  return response.data;
};

// Create user
export const createUser = async (userData: unknown) => {
  const response = await api.post("/api/v1/users", userData);
  return response.data;
};

// Update user
export const updateUser = async (
  userId: number | string,
  userData: unknown
) => {
  const response = await api.put(
    `/api/v1/users/${userId}`,
    userData
  );
  return response.data;
};

// Delete user
export const deleteUser = async (userId: number | string) => {
  const response = await api.delete(`/api/v1/users/${userId}`);
  return response.data;
};
