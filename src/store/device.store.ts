/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { DeviceType } from "@/types/device.type";
import { deviceService } from "@/services/device.service";

type DeviceState = {
  devices: DeviceType[];
  currentDevice: DeviceType | null;
  loading: boolean;
  error: string | null;
};

const initialState: DeviceState = {
  devices: [],
  currentDevice: null,
  loading: false,
  error: null,
};

// ✅ Async Thunks
export const fetchDevices = createAsyncThunk("devices/fetchAll", async (_, { rejectWithValue }) => {
  try {
    const res = await deviceService.list({});
    return res.data.data.Device as DeviceType[];
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

export const fetchDeviceById = createAsyncThunk<DeviceType, string>(
  "devices/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await deviceService.getById(id);
      return res.data.data as DeviceType; // ✅ only return DeviceType
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);


export const createDevice = createAsyncThunk("devices/create", async (payload: Partial<DeviceType>, { dispatch, rejectWithValue }) => {
  try {
    await deviceService.create(payload);
    dispatch(fetchDevices()); // refresh list
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

export const updateDevice = createAsyncThunk(
  "devices/update",
  async ({ id, payload }: { id: string; payload: Partial<DeviceType> }, { dispatch, rejectWithValue }) => {
    try {
      await deviceService.update(id, payload);
      dispatch(fetchDevices());
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteDevice = createAsyncThunk("devices/delete", async (id: string, { dispatch, rejectWithValue }) => {
  try {
    await deviceService.delete(id);
    dispatch(fetchDevices());
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

// ✅ Slice
const deviceSlice = createSlice({
  name: "devices",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchDevices
      .addCase(fetchDevices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDevices.fulfilled, (state, action: PayloadAction<DeviceType[]>) => {
        state.loading = false;
        state.devices = action.payload;
      })
      .addCase(fetchDevices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // fetchDeviceById
      .addCase(fetchDeviceById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDeviceById.fulfilled, (state, action: PayloadAction<DeviceType>) => {
        state.loading = false
        state.currentDevice = action.payload;
      })
      .addCase(fetchDeviceById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // create/update/delete just affect loading/error
      .addCase(createDevice.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createDevice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(updateDevice.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDevice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(deleteDevice.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteDevice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default deviceSlice.reducer;
