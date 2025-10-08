export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: "/auth/login",
        SEND_LOGIN_OTP: "/auth/send-login-otp",
        LOGIN_OTP: "/auth/login-otp",
        FORGOT_PASSWORD: "/auth/forgot-password",
        RESET_PASSWORD: "/auth/reset-password",
        REFRESH_TOKEN: "/auth/refresh-token",
        LOGOUT: "/auth/logout",
        SIGNUP: "/auth/signup",
    },

    USER: {
        LIST: '/users',
        CREATE: '/users',
        UPDATE: (id: string) => `/users/${id}`,
        DELETE: (id: string) => `/users/${id}`,
        GET_ONE: (id: string) => `/users/${id}`,
    },

    DEVICE: {
        LIST: '/devices',
        CREATE: '/devices',
        UPDATE: (id: string) => `/devices/${id}`,
        DELETE: (id: string) => `/devices/${id}`,
        GET_ONE: (id: string) => `/devices/${id}`,
    },
};
