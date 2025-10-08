/* eslint-disable @typescript-eslint/no-explicit-any */
import { authService } from "@/services/auth.service";
import { UserType } from "@/types/user.type";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";


interface AuthState {
  user: UserType | null;
  accessToken: string | null;
  loading: boolean;
  error: string | null;
  message: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  loading: false,
  error: null,
  message: null,
};

// 1. Login with email + password + optional OTP
export const login = createAsyncThunk(
  "auth/login",
  async (
    payload: { email: string; password: string; otp?: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await authService.login(payload.email, payload.password, payload.otp);
      console.log(res)
      return res.data.data; // { message, user, accessToken }
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// 2. Send OTP for passwordless login
export const sendLoginOtp = createAsyncThunk(
  "auth/sendLoginOtp",
  async (payload: { email: string }, { rejectWithValue }) => {
    try {
      const res = await authService.sendLoginOtp(payload.email);
      return res.data.data; // message
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// 3. Login with email + OTP (passwordless)
export const loginWithOtp = createAsyncThunk(
  "auth/loginWithOtp",
  async (
    payload: { email: string; otp: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await authService.loginWithOtp(payload.email, payload.otp);
      return res.data.data; // { message, user, accessToken }
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// 4. Forgot password (request reset email)
export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (payload: { email: string }, { rejectWithValue }) => {
    try {
      const res = await authService.sendResetPasswordEmail(payload.email);
      return res.data.data; // message
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// 5. Reset password using token
export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (
    payload: { token: string; newPassword: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await authService.resetPassword(payload.token, payload.newPassword);
      return res.data.data; // message
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// 6. Signup
export const signup = createAsyncThunk(
  "auth/signup",
  async (
    payload: {
      email: string;
      password: string;
      fullName: string;
      phoneNumber: string;
      role: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const res = await authService.signup(payload);
      return res.data.data; // { message, user, accessToken }
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// 7. Refresh token
export const refreshToken = createAsyncThunk(
  "auth/refreshToken",
  async (_, { rejectWithValue }) => {
    try {
      const res = await authService.refreshToken();
      return res.data.data; // { accessToken }
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// 8. Logout
export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const res = await authService.logout();
      return res.data.data; // message
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// Slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    clearMessage(state) {
      state.message = null;
    },
    setAccessToken(state, action: PayloadAction<string>) {
      state.accessToken = action.payload;
    },
    setUser(state, action: PayloadAction<UserType | null>) {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    // login
    builder.addCase(login.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.message = action.payload.message;
    });
    builder.addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // sendLoginOtp
    builder.addCase(sendLoginOtp.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    });
    builder.addCase(sendLoginOtp.fulfilled, (state, action) => {
      state.loading = false;
      state.message = action.payload.message || "OTP sent";
    });
    builder.addCase(sendLoginOtp.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // loginWithOtp
    builder.addCase(loginWithOtp.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    });
    builder.addCase(loginWithOtp.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.message = action.payload.message;
    });
    builder.addCase(loginWithOtp.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // forgotPassword
    builder.addCase(forgotPassword.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    });
    builder.addCase(forgotPassword.fulfilled, (state, action) => {
      state.loading = false;
      state.message = action.payload.message || "Password reset email sent";
    });
    builder.addCase(forgotPassword.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // resetPassword
    builder.addCase(resetPassword.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    });
    builder.addCase(resetPassword.fulfilled, (state, action) => {
      state.loading = false;
      state.message = action.payload.message || "Password reset successful";
    });
    builder.addCase(resetPassword.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // signup
    builder.addCase(signup.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    });
    builder.addCase(signup.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.message = action.payload.message;
    });
    builder.addCase(signup.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // refreshToken
    builder.addCase(refreshToken.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    });
    builder.addCase(refreshToken.fulfilled, (state, action) => {
      state.loading = false;
      state.accessToken = action.payload.accessToken;
    });
    builder.addCase(refreshToken.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
      state.accessToken = null;
      state.user = null;
    });

    // logout
    builder.addCase(logout.fulfilled, (state) => {
      state.user = null;
      state.accessToken = null;
      state.message = "Logged out successfully";
      state.error = null;
    });
    builder.addCase(logout.rejected, (state, action) => {
      state.error = action.payload as string;
    });
  },
});

export const { clearError, clearMessage, setAccessToken, setUser } = authSlice.actions;
export default authSlice.reducer;
