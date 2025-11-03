import { configureStore } from "@reduxjs/toolkit";
import transactionReducer from "@/store/transactionSlice";

const store = configureStore({
  reducer: {
    transactions: transactionReducer,
  },
});

export default store;
