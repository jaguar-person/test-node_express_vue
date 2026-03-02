import { vi } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import TodoPage from '@/pages/TodoPage.vue';
import API from '@/api';

vi.mock('@/api', () => ({
  default: {
    getTodos: vi.fn(),
    addTodo: vi.fn(),
    toggleTodo: vi.fn(),
    deleteTodo: vi.fn(),
  },
}));

describe('TodoPage.vue', () => {
  const mockToast = { success: vi.fn() };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const mountPage = (options = {}) =>
    shallowMount(TodoPage, {
      mocks: { $toast: mockToast },
      ...options,
    });

  it('fetches todos on created and sets them', async () => {
    const todos = [
      { _id: '1', content: 'One', completed: false },
      { _id: '2', content: 'Two', completed: true },
    ];
    API.getTodos.mockResolvedValue({ todos, message: 'Loaded' });

    const wrapper = mountPage();
    await wrapper.vm.$nextTick();
    await Promise.resolve(); // flush created() promise

    expect(API.getTodos).toHaveBeenCalled();
    expect(wrapper.vm.todos).toEqual(todos);
    expect(mockToast.success).toHaveBeenCalledWith('Loaded');
  });

  it('addTodo calls API, pushes new todo, and shows toast', async () => {
    API.getTodos.mockResolvedValue({ todos: [], message: 'OK' });
    const wrapper = mountPage();
    await wrapper.vm.$nextTick();
    await Promise.resolve();
    mockToast.success.mockClear();

    const newTodo = { _id: 'new-1', content: 'New task', completed: false };
    API.addTodo.mockResolvedValue({ todo: newTodo, message: 'Added' });

    await wrapper.vm.addTodo('New task');

    expect(API.addTodo).toHaveBeenCalledWith({
      content: 'New task',
      completed: false,
    });
    expect(wrapper.vm.todos).toContainEqual(newTodo);
    expect(mockToast.success).toHaveBeenCalledWith('Added');
  });

  it('toggleTodo updates local todo and calls API', async () => {
    const todos = [{ _id: '1', content: 'Task', completed: false }];
    API.getTodos.mockResolvedValue({ todos, message: 'OK' });
    const wrapper = mountPage();
    await wrapper.vm.$nextTick();
    await Promise.resolve();
    mockToast.success.mockClear();

    API.toggleTodo.mockResolvedValue({ message: 'Toggled' });

    await wrapper.vm.toggleTodo('1');

    expect(wrapper.vm.todos[0].completed).toBe(true);
    expect(API.toggleTodo).toHaveBeenCalledWith('1', true);
    expect(mockToast.success).toHaveBeenCalledWith('Toggled');
  });

  it('removeTodo filters out todo and calls API', async () => {
    const todos = [
      { _id: '1', content: 'Keep', completed: false },
      { _id: '2', content: 'Remove', completed: false },
    ];
    API.getTodos.mockResolvedValue({ todos, message: 'OK' });
    const wrapper = mountPage();
    await wrapper.vm.$nextTick();
    await Promise.resolve();
    mockToast.success.mockClear();

    API.deleteTodo.mockResolvedValue({ message: 'Deleted' });

    await wrapper.vm.removeTodo('2');

    expect(wrapper.vm.todos).toHaveLength(1);
    expect(wrapper.vm.todos[0]._id).toBe('1');
    expect(API.deleteTodo).toHaveBeenCalledWith('2');
    expect(mockToast.success).toHaveBeenCalledWith('Deleted');
  });

  it('renders TodoLayout, TodoInput, and TodoList', () => {
    API.getTodos.mockResolvedValue({ todos: [], message: 'OK' });
    const wrapper = mountPage();
    expect(wrapper.findComponent({ name: 'TodoLayout' }).exists()).toBe(true);
    expect(wrapper.findComponent({ name: 'TodoInput' }).exists()).toBe(true);
    expect(wrapper.findComponent({ name: 'TodoList' }).exists()).toBe(true);
  });

  it('passes todos to TodoList and wires add/toggle/remove', async () => {
    const todos = [{ _id: '1', content: 'Item', completed: false }];
    API.getTodos.mockResolvedValue({ todos, message: 'OK' });
    const wrapper = mountPage();
    await wrapper.vm.$nextTick();
    await Promise.resolve();

    const todoList = wrapper.findComponent({ name: 'TodoList' });
    expect(todoList.props('todos')).toEqual(todos);

    todoList.vm.$emit('toggle', '1');
    await wrapper.vm.$nextTick();
    expect(API.toggleTodo).toHaveBeenCalled();

    todoList.vm.$emit('remove', '1');
    await wrapper.vm.$nextTick();
    expect(API.deleteTodo).toHaveBeenCalledWith('1');
  });
});
