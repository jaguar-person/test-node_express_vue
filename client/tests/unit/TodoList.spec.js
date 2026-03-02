import { shallowMount } from '@vue/test-utils';
import TodoList from '@/components/todo/TodoList.vue';

describe('TodoList.vue', () => {
  const todos = [
    { _id: '1', content: 'Task one', completed: false },
    { _id: '2', content: 'Task two', completed: true },
  ];

  it('renders a TodoItem for each todo', () => {
    const wrapper = shallowMount(TodoList, { propsData: { todos } });
    const items = wrapper.findAllComponents({ name: 'TodoItem' });
    expect(items).toHaveLength(2);
    expect(items.at(0).props('todo')).toEqual(todos[0]);
    expect(items.at(1).props('todo')).toEqual(todos[1]);
  });

  it('renders nothing when todos is empty', () => {
    const wrapper = shallowMount(TodoList, { propsData: { todos: [] } });
    expect(wrapper.findAllComponents({ name: 'TodoItem' })).toHaveLength(0);
  });

  it('emits "toggle" when a TodoItem emits toggle', async () => {
    const wrapper = shallowMount(TodoList, { propsData: { todos } });
    const firstItem = wrapper.findComponent({ name: 'TodoItem' });
    firstItem.vm.$emit('toggle', '1');
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted().toggle).toBeTruthy();
    expect(wrapper.emitted().toggle[0]).toEqual(['1']);
  });

  it('emits "remove" when a TodoItem emits remove', async () => {
    const wrapper = shallowMount(TodoList, { propsData: { todos } });
    const firstItem = wrapper.findComponent({ name: 'TodoItem' });
    firstItem.vm.$emit('remove', '1');
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted().remove).toBeTruthy();
    expect(wrapper.emitted().remove[0]).toEqual(['1']);
  });
});
