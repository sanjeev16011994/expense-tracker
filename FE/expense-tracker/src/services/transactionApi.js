import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 5000,
  headers: { "Content-Type": "application/json" },
});

export const getTransactions = async (filters = {}) => {
  try {
    // Build query string from filters
    const query = new URLSearchParams(filters).toString();
    const response = await axiosInstance.get(`/transactions?${query}`);
    return response;
  } catch (error) {
    console.error("Error fetching transactions:", error);
    throw error;
  }
};

export const addTransaction = async (transaction) => {
  try {
    const response = await axiosInstance.post("/transactions", transaction);
    return response;
  } catch (error) {
    console.error("Error adding transaction:", error);
    throw error;
  }
};

export const deleteTransaction = async (id) => {
  try {
    const response = await axiosInstance.delete(`/transactions/${id}`);
    return response;
  } catch (error) {
    console.error("Error deleting transaction:", error);
    throw error;
  }
};

export const updateTransaction = async (id, updatedData) => {
  try {
    const response = await axiosInstance.put(
      `/transactions/${id}`,
      updatedData
    );
    return response;
  } catch (error) {
    console.error("Error updating transaction:", error);
    throw error;
  }
};
