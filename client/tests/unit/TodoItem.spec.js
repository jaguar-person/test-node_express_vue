import { shallowMount } from '@vue/test-utils';
import TodoItem from '@/components/todo/TodoItem.vue';

describe('TodoItem.vue', () => {
  const todo = { _id: 'abc', content: 'Buy milk', completed: false };

  it('renders todo content', () => {
    const wrapper = shallowMount(TodoItem, { propsData: { todo } });
    expect(wrapper.text()).toContain('Buy milk');
  });

  it('applies completed class when todo is completed', () => {
    const completedTodo = { ...todo, completed: true };
    const wrapper = shallowMount(TodoItem, { propsData: { todo: completedTodo } });
    const span = wrapper.find('span');
    expect(span.classes()).toContain('completed');
  });

  it('does not apply completed class when todo is not completed', () => {
    const wrapper = shallowMount(TodoItem, { propsData: { todo } });
    const span = wrapper.find('span');
    expect(span.classes()).not.toContain('completed');
  });

  it('emits "toggle" with todo id when checkbox changes', async () => {
    const wrapper = shallowMount(TodoItem, { propsData: { todo } });
    const checkbox = wrapper.findComponent({ name: 'BaseCheckbox' });
    checkbox.vm.$emit('change', true);
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted().toggle).toBeTruthy();
    expect(wrapper.emitted().toggle[0]).toEqual(['abc']);
  });

  it('emits "remove" with todo id when delete button is clicked', async () => {
    const wrapper = shallowMount(TodoItem, { propsData: { todo } });
    const button = wrapper.findComponent({ name: 'BaseButton' });
    button.vm.$emit('click');
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted().remove).toBeTruthy();
    expect(wrapper.emitted().remove[0]).toEqual(['abc']);
  });

  it('passes completed state to BaseCheckbox', () => {
    const completedTodo = { ...todo, completed: true };
    const wrapper = shallowMount(TodoItem, { propsData: { todo: completedTodo } });
    expect(wrapper.findComponent({ name: 'BaseCheckbox' }).props('checked')).toBe(true);
  });
});
