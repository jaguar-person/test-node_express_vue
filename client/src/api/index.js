// Centralized API module for talking to the backend todo service
import Vue from "vue";
import axios from "axios";

const BASE_URL = "http://localhost:5000/api/";

axios.defaults.baseURL = BASE_URL;


// Show error toast.
const showErrorToast = (message) => {
  if (Vue.prototype.$toast) {
    Vue.prototype.$toast.error(message);
  }
};

// Normalize axios errors into a consistent shape for callers.
const normalizeError = (error) => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const serverMessage = error.response?.data?.message ?? error.response?.data?.error;
    const message =
      serverMessage ||
      (status ? `Request failed with status ${status}` : error.message) ||
      "Network or server error.";
    return { message, status, code: error.code };
  }
  return {
    message: error?.message ?? "An unexpected error occurred.",
    code: error?.code,
  };
};

// Fetch all todos from the server
const getTodos = async () => {
  try {
    const response = await axios.get("/todos");
    return response.data;
  } catch (error) {
    const { message, status, code } = normalizeError(error);
    console.error("[getTodos]", message, { status, code });
    showErrorToast(message);
    throw new Error(message);
  }
};

// Create a new todo on the server
const addTodo = async (data) => {
  try {
    const response = await axios.post("/todos", data);
    return response.data;
  } catch (error) {
    const { message, status, code } = normalizeError(error);
    console.error("[addTodo]", message, { status, code });
    showErrorToast(message);
    throw new Error(message);
  }
};

// Toggle completion state for a single todo
const toggleTodo = async (id, completed) => {
  try {
    const response = await axios.put(`/todos/${id}`, { completed });
    return response.data;
  } catch (error) {
    const { message, status, code } = normalizeError(error);
    console.error("[toggleTodo]", message, { status, code });
    showErrorToast(message);
    throw new Error(message);
  }
};

// Delete a todo by id
const deleteTodo = async (id) => {
  try {
    const response = await axios.delete(`/todos/${id}`);
    return response.data;
  } catch (error) {
    const { message, status, code } = normalizeError(error);
    console.error("[deleteTodo]", message, { status, code });
    showErrorToast(message);
    throw new Error(message);
  }
};

export default {
  getTodos,
  addTodo,
  toggleTodo,
  deleteTodo,
};
