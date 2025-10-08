export interface DeviceLocation {
    latitude: number
    longitude: number
    address: string
}

export interface DeviceSpecifications {
    battery?: string
    connectivity?: string

}

export interface DeviceType {
    id: string
    deviceId: string
    deviceName: string
    deviceType: string
    status: "active" | "inactive" | string // narrow to union if you know exact statuses
    isActive: boolean
    location: DeviceLocation
    specifications: DeviceSpecifications
    lastSeen: string
    createdAt: string
    updatedAt: string
}
