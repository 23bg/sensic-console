/* eslint-disable @typescript-eslint/no-explicit-any */
import { integrationService } from "@/services/integration.service";
import IntegrationTypes from "@/types";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";


type IntegrationState = {
    integrations: IntegrationTypes[];
    currentIntegration: IntegrationTypes | null;
    loading: boolean;
    error: string | null;
};

const initialState: IntegrationState = {
    integrations: [],
    currentIntegration: null,
    loading: false,
    error: null,
};

// ✅ Async Thunks
export const fetchIntegrations = createAsyncThunk(
    "integrations/fetchAll",
    async (_, { rejectWithValue }) => {
        try {
            const res = await integrationService.list({});
            return res.data.data.Integration as IntegrationTypes[];
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);

export const fetchIntegrationById = createAsyncThunk(
    "integrations/fetchById",
    async (id: string, { rejectWithValue }) => {
        try {
            const res = await integrationService.getById(id);
            return res.data as IntegrationTypes;
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);

export const createIntegration = createAsyncThunk(
    "integrations/create",
    async (payload: Partial<IntegrationTypes>, { dispatch, rejectWithValue }) => {
        try {
            await integrationService.create(payload);
            dispatch(fetchIntegrations()); // refresh list
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);

export const updateIntegration = createAsyncThunk(
    "integrations/update",
    async (
        { id, payload }: { id: string; payload: Partial<IntegrationTypes> },
        { dispatch, rejectWithValue }
    ) => {
        try {
            await integrationService.update(id, payload);
            dispatch(fetchIntegrations());
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);

export const deleteIntegration = createAsyncThunk(
    "integrations/delete",
    async (id: string, { dispatch, rejectWithValue }) => {
        try {
            await integrationService.delete(id);
            dispatch(fetchIntegrations());
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);

// ✅ Slice
const integrationSlice = createSlice({
    name: "integrations",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // fetchIntegrations
            .addCase(fetchIntegrations.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(
                fetchIntegrations.fulfilled,
                (state, action: PayloadAction<IntegrationTypes[]>) => {
                    state.loading = false;
                    state.integrations = action.payload;
                }
            )
            .addCase(fetchIntegrations.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // fetchIntegrationById
            .addCase(fetchIntegrationById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(
                fetchIntegrationById.fulfilled,
                (state, action: PayloadAction<IntegrationTypes>) => {
                    state.loading = false;
                    state.currentIntegration = action.payload;
                }
            )
            .addCase(fetchIntegrationById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // create/update/delete just affect loading/error
            .addCase(createIntegration.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createIntegration.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            .addCase(updateIntegration.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateIntegration.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            .addCase(deleteIntegration.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteIntegration.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export default integrationSlice.reducer;
