import { mount } from '@vue/test-utils';
import TodoLayout from '@/components/todo/TodoLayout.vue';

describe('TodoLayout.vue', () => {
  it('renders heading', () => {
    const wrapper = mount(TodoLayout);
    expect(wrapper.find('h1').text()).toBe('Todo List with Real-Time Updates');
  });

  it('renders default slot content', () => {
    const wrapper = mount(TodoLayout, {
      slots: { default: '<p class="slot-content">Slot content</p>' },
    });
    expect(wrapper.find('.slot-content').text()).toBe('Slot content');
  });

  it('has layout class for styling', () => {
    const wrapper = mount(TodoLayout);
    expect(wrapper.find('.layout').exists()).toBe(true);
  });
});
