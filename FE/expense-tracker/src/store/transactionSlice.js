import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  addTransaction,
  deleteTransaction,
  getTransactions,
  updateTransaction,
} from "../services/transactionApi";

export const fetchTransactions = createAsyncThunk(
  "transactions/fetchTransactions",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const res = await getTransactions(filters);
      return res.data.items;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch transactions"
      );
    }
  }
);

export const editTransaction = createAsyncThunk(
  "transactions/editTransaction",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await updateTransaction(id, data);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch transactions"
      );
    }
  }
);

export const createTransaction = createAsyncThunk(
  "transactions/createTransaction",
  async (transactionData, { rejectWithValue }) => {
    try {
      const res = await addTransaction(transactionData);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to add transaction"
      );
    }
  }
);
export const removeTransaction = createAsyncThunk(
  "transactions/removeTransaction",
  async (id, { rejectWithValue }) => {
    try {
      const res = await deleteTransaction(id);
      console.log("Delete thunk response:", res);
      return res.data;
    } catch (error) {
      console.error("Failed to delete transaction:", error);
      return rejectWithValue(
        error.response?.data || "Failed to delete transaction"
      );
    }
  }
);

const transactionSlice = createSlice({
  name: "transactions",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch transactions
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add transaction
      .addCase(createTransaction.pending, (state) => {
        state.loading = true;
      })
      .addCase(createTransaction.fulfilled, (state, action) => {
        state.loading = false;
        const newTransaction = action.payload;
        state.list.unshift(newTransaction);
      })
      .addCase(createTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete transaction
      .addCase(removeTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeTransaction.fulfilled, (state, action) => {
        state.loading = false;
        const deletedId = action.payload._id || action.meta.arg;
        state.list = state.list.filter((t) => t._id !== deletedId);
      })
      .addCase(removeTransaction.rejected, (state, action) => {
        state.loading = false;
        console.log(action);
        state.error = action.payload;
      });
    //update transaction
    builder
      .addCase(editTransaction.pending, (state) => {
        state.loading = true;
      })
      .addCase(editTransaction.fulfilled, (state, action) => {
        state.loading = false;
        const updatedTransaction = action.payload;
        const index = state.list.findIndex(
          (t) => t._id === updatedTransaction._id
        );
        if (index !== -1) {
          state.list[index] = updatedTransaction;
        }
      });
  },
});

export default transactionSlice.reducer;
