const BASE_URL = import.meta.env.VITE_API_URL

export const API = {
  AUTH: {
    LOGIN: `${BASE_URL}/auth/login`,
    SIGNUP: `${BASE_URL}/auth/signup`,
    VERIFY_OTP: `${BASE_URL}/auth/verify-otp`,
    FORGOT_PASSWORD: `${BASE_URL}/auth/forgot-password`,
    RESET_PASSWORD: `${BASE_URL}/auth/reset-password`,
  },
  USER: {
    PROFILE: `${BASE_URL}/user/profile`,
    UPDATE_PROFILE: `${BASE_URL}/user/update`,
  },
  DEVICE: {
    LIST: `${BASE_URL}/devices`,
    STATUS: (deviceId: string) => `${BASE_URL}/devices/${deviceId}/status`,
  },
}
