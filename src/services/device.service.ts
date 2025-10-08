import { api } from "@/api/axios-instances";
import { DeviceType } from "@/types/device.type";

type DeviceListResponse = {
    data: {
        Device: DeviceType[];
    };
};

type DeviceResponse = {
    data: DeviceType;
};

type GenericResponse = {
    message: string;
};

// ✅ CRUD helpers
export const deviceService = {
    // List all devices (optional filters as params)
    list: (params?: Partial<DeviceType>) =>
        api.get<DeviceListResponse>("/devices", { params }),

    // Get device by ID
    getById: (id: string) => api.get<DeviceResponse>(`/devices/${id}`),

    // Create device
    create: (payload: Partial<DeviceType>) =>
        api.post<GenericResponse>("/devices", payload),

    // Update device
    update: (id: string, payload: Partial<DeviceType>) =>
        api.put<GenericResponse>(`/devices/${id}`, payload),

    // Delete device
    delete: (id: string) => api.delete<GenericResponse>(`/devices/${id}`),
};
