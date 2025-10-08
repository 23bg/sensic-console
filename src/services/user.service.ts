
import { api } from "@/api/axios-instances";
import { UserType } from "@/types/user.type";

const BASE_URL = "/users";

export const userService = {
    // ✅ Get all users
    list: async () => {
        return await api.get<{ data: UserType[] }>(BASE_URL);
    },

    // ✅ Get single user by ID
    getById: async (id: string) => {
        return await api.get<{ data: UserType }>(`${BASE_URL}/${id}`);
    },

    // ✅ Create user
    create: async (payload: Partial<UserType>) => {
        return await api.post(BASE_URL, payload);
    },

    // ✅ Update user
    update: async (id: string, payload: Partial<UserType>) => {
        return await api.put(`${BASE_URL}/${id}`, payload);
    },

    // ✅ Delete user
    delete: async (id: string) => {
        return await api.delete(`${BASE_URL}/${id}`);
    },
};
