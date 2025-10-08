import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/store/auth.store"; // adjust path as needed
import deviceReducer from "@/store/device.store"
import userReducer from "@/store/user.store";
import integrationReducer from "@/store/integration.store"
export const store = configureStore({
  reducer: {
    auth: authReducer,
    // add other reducers here

    device: deviceReducer,

    user: userReducer,

    integrations: integrationReducer

  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
