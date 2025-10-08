
export interface IntegrationType {
    id: string;
    name: string;
    provider: string;
    status: "ACTIVE" | "INACTIVE" | "FAILED" | "PENDING";
    apiKey?: string;
    config?: []; // flexible for provider-specific settings
    createdAt: string;
    updatedAt: string;
}
