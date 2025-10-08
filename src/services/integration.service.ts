/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "@/api/axios-instances";
import IntegrationTypes from "@/types";

type ListResponse = {
    data: {
        Integration: IntegrationTypes[];
    };
};

export const integrationService = {
    // ✅ List all integrations
    list: async (params?: any) => {
        return await api.get<ListResponse>("/integrations", { params });
    },

    // ✅ Get integration by ID
    getById: async (id: string) => {
        return await api.get<IntegrationTypes>(`/integrations/${id}`);
    },

    // ✅ Create integration
    create: async (payload: Partial<IntegrationTypes>) => {
        return await api.post("/integrations", payload);
    },

    // ✅ Update integration
    update: async (id: string, payload: Partial<IntegrationTypes>) => {
        return await api.put(`/integrations/${id}`, payload);
    },

    // ✅ Delete integration
    delete: async (id: string) => {
        return await api.delete(`/integrations/${id}`);
    },
};
