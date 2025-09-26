import { api } from "../api";
import { User } from "@/types";

export const usersApi = {
  // Get all users (for assignment dropdown)
  getUsers: async (): Promise<User[]> => {
    const response = await api.get<User[]>("/users");
    return response.data;
  },

  // Get single user
  getUser: async (id: string): Promise<User> => {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  },
};
