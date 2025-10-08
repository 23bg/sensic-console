/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "@/api/axios-instances"; // ✅ axios instance
import { UserType } from "@/types/user.type";

//
// ✅ Response Wrappers
//
type ApiResponse<T> = {
    data: T;
};

type LoginResponse = {
    message: string;
    user: UserType;
    accessToken: string;
};

type TokenResponse = {
    accessToken: string;
};

type GenericResponse = {
    message: string;
};

//
// ✅ Auth Service
//
export const authService = {
    // 1. Login with email/password (+ optional OTP)
    login: async (email: string, password: string, otp?: string) => {
        return await api.post<ApiResponse<LoginResponse>>("/auth/login", {
            email,
            password,
            otp,
        });
    },

    // 2. Send OTP for login
    sendLoginOtp: async (email: string) => {
        return await api.post<ApiResponse<GenericResponse>>(
            "/auth/send-login-otp",
            { email }
        );
    },

    // 3. Login with OTP (passwordless)
    loginWithOtp: async (email: string, otp: string) => {
        return await api.post<ApiResponse<LoginResponse>>("/auth/login-otp", {
            email,
            otp,
        });
    },

    // 4. Forgot password
    sendResetPasswordEmail: async (email: string) => {
        return await api.post<ApiResponse<GenericResponse>>(
            "/auth/forgot-password",
            { email }
        );
    },

    // 5. Reset password
    resetPassword: async (token: string, newPassword: string) => {
        return await api.post<ApiResponse<GenericResponse>>(
            "/auth/reset-password",
            { token, newPassword }
        );
    },

    // 6. Signup
    signup: async (payload: {
        email: string;
        password: string;
        fullName: string;
        phoneNumber: string;
        role: string;
    }) => {
        return await api.post<ApiResponse<LoginResponse>>("/auth/signup", payload);
    },

    // 7. Refresh token
    refreshToken: async () => {
        return await api.post<ApiResponse<TokenResponse>>("/auth/refresh-token");
    },

    // 8. Logout
    logout: async () => {
        return await api.post<ApiResponse<GenericResponse>>("/auth/logout");
    },
};
