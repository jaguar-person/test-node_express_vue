jest.mock("mongoose", () => ({
  isValidObjectId: jest.fn(),
}));

jest.mock("../models/todo", () => {
  const mockFind = jest.fn();
  const mockFindByIdAndUpdate = jest.fn();
  const mockSave = jest.fn();

  const mockTodo = function (data) {
    return {
      ...data,
      save: mockSave,
    };
  };

  mockTodo.find = mockFind;
  mockTodo.findByIdAndUpdate = mockFindByIdAndUpdate;
  mockTodo.__mock = { mockFind, mockFindByIdAndUpdate, mockSave };

  return mockTodo;
});

const { isValidObjectId } = require("mongoose");
const Todo = require("../models/todo");

const { getAllTodos, createTodo, updateTodo, deleteTodo } = require(
  "../controller/todoController",
);

const createMockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Todo Controller", () => {
  describe("getAllTodos", () => {
    it("should return all non-deleted todos with status 200", async () => {
      const todos = [
        { _id: "1", content: "Test todo 1", deletedAt: null },
        { _id: "2", content: "Test todo 2", deletedAt: null },
      ];

      Todo.__mock.mockFind.mockResolvedValueOnce(todos);

      const req = {};
      const res = createMockResponse();

      await getAllTodos(req, res);

      expect(Todo.__mock.mockFind).toHaveBeenCalledWith({
        deletedAt: null,
      });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: "Todos retrieved successfully",
        todos,
      });
    });

    it("should return 500 if database throws an error", async () => {
      Todo.__mock.mockFind.mockRejectedValueOnce(new Error("DB error"));

      const req = {};
      const res = createMockResponse();

      await getAllTodos(req, res);

      expect(Todo.__mock.mockFind).toHaveBeenCalledWith({
        deletedAt: null,
      });
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: "Internal server error",
      });
    });
  });

  describe("createTodo", () => {
    it("should return 400 if content is missing or empty", async () => {
      const req = { body: { content: "   " } };
      const res = createMockResponse();

      await createTodo(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Content is required",
      });
    });

    it("should create a todo and return it", async () => {
      const savedTodo = { _id: "1", content: "New todo" };
      Todo.__mock.mockSave.mockResolvedValueOnce(savedTodo);

      const req = { body: { content: "New todo" } };
      const res = createMockResponse();

      await createTodo(req, res);

      expect(Todo.__mock.mockSave).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith({
        message: "Todo created successfully",
        todo: savedTodo,
      });
    });

    it("should return 500 if saving todo fails", async () => {
      Todo.__mock.mockSave.mockRejectedValueOnce(new Error("DB error"));

      const req = { body: { content: "New todo" } };
      const res = createMockResponse();

      await createTodo(req, res);

      expect(Todo.__mock.mockSave).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: "Internal server error",
      });
    });
  });

  describe("updateTodo", () => {
    it("should return 400 for invalid object id", async () => {
      isValidObjectId.mockReturnValueOnce(false);

      const req = { params: { id: "invalid-id" }, body: { completed: true } };
      const res = createMockResponse();

      await updateTodo(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Invalid ID format",
      });
      expect(Todo.__mock.mockFindByIdAndUpdate).not.toHaveBeenCalled();
    });

    it("should return 404 when todo is not found", async () => {
      isValidObjectId.mockReturnValueOnce(true);
      Todo.__mock.mockFindByIdAndUpdate.mockResolvedValueOnce(null);

      const req = { params: { id: "507f1f77bcf86cd799439011" }, body: { completed: true } };
      const res = createMockResponse();

      await updateTodo(req, res);

      expect(Todo.__mock.mockFindByIdAndUpdate).toHaveBeenCalledWith(
        "507f1f77bcf86cd799439011",
        { completed: true },
        { new: true }
      );
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        error: "Todo not found",
      });
    });

    it("should update todo and return success message", async () => {
      isValidObjectId.mockReturnValueOnce(true);
      Todo.__mock.mockFindByIdAndUpdate.mockResolvedValueOnce({
        _id: "507f1f77bcf86cd799439011",
        completed: true,
      });

      const req = { params: { id: "507f1f77bcf86cd799439011" }, body: { completed: true } };
      const res = createMockResponse();

      await updateTodo(req, res);

      expect(Todo.__mock.mockFindByIdAndUpdate).toHaveBeenCalledWith(
        "507f1f77bcf86cd799439011",
        { completed: true },
        { new: true }
      );
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: "Todo updated successfully",
      });
    });
  });

  describe("deleteTodo", () => {
    it("should return 400 for invalid object id", async () => {
      isValidObjectId.mockReturnValueOnce(false);

      const req = { params: { id: "invalid-id" } };
      const res = createMockResponse();

      await deleteTodo(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Invalid ID format",
      });
      expect(Todo.__mock.mockFindByIdAndUpdate).not.toHaveBeenCalled();
    });

    it("should return 404 when todo is not found", async () => {
      isValidObjectId.mockReturnValueOnce(true);
      Todo.__mock.mockFindByIdAndUpdate.mockResolvedValueOnce(null);

      const req = { params: { id: "507f1f77bcf86cd799439011" } };
      const res = createMockResponse();

      await deleteTodo(req, res);

      expect(Todo.__mock.mockFindByIdAndUpdate).toHaveBeenCalledWith(
        "507f1f77bcf86cd799439011",
        { deletedAt: expect.any(Date) },
        { new: true }
      );
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        error: "Todo not found",
      });
    });

    it("should soft delete todo and return success message", async () => {
      isValidObjectId.mockReturnValueOnce(true);
      Todo.__mock.mockFindByIdAndUpdate.mockResolvedValueOnce({
        _id: "507f1f77bcf86cd799439011",
        deletedAt: new Date(),
      });

      const req = { params: { id: "507f1f77bcf86cd799439011" } };
      const res = createMockResponse();

      await deleteTodo(req, res);

      expect(Todo.__mock.mockFindByIdAndUpdate).toHaveBeenCalledWith(
        "507f1f77bcf86cd799439011",
        { deletedAt: expect.any(Date) },
        { new: true }
      );
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: "Todo deleted successfully",
      });
    });
  });
});
