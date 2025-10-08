import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

import { UserType } from "@/types/user.type";
import { userService } from "@/services/user.service";

// ✅ Thunks
export const fetchUsers = createAsyncThunk<UserType[]>(
  "users/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await userService.list();
      return res.data.data as UserType[];
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchUserById = createAsyncThunk<UserType, string>(
  "users/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await userService.getById(id);
      return res.data.data as UserType;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const createUser = createAsyncThunk<void, Partial<UserType>>(
  "users/create",
  async (payload, { rejectWithValue, dispatch }) => {
    try {
      await userService.create(payload);
      dispatch(fetchUsers()); // refresh list
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateUser = createAsyncThunk<void, { id: string; payload: Partial<UserType> }>(
  "users/update",
  async ({ id, payload }, { rejectWithValue, dispatch }) => {
    try {
      await userService.update(id, payload);
      dispatch(fetchUsers()); // refresh list
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteUser = createAsyncThunk<void, string>(
  "users/delete",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      await userService.delete(id);
      dispatch(fetchUsers()); // refresh list
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// ✅ State type
interface UserState {
  users: UserType[];
  currentUser: UserType | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  users: [],
  currentUser: null,
  loading: false,
  error: null,
};

// ✅ Slice
const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearCurrentUser: (state) => {
      state.currentUser = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchUsers
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<UserType[]>) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // fetchUserById
      .addCase(fetchUserById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserById.fulfilled, (state, action: PayloadAction<UserType>) => {
        state.loading = false;
        state.currentUser = action.payload;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // create/update/delete → handled only for error/loading
      .addCase(createUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(createUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(updateUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCurrentUser } = userSlice.actions;
export default userSlice.reducer;
