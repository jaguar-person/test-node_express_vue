import { mount } from '@vue/test-utils';
import TodoInput from '@/components/todo/TodoInput.vue';

describe('TodoInput.vue', () => {
  it('emits "add" with trimmed text and then clears input', async () => {
    const wrapper = mount(TodoInput);

    const input = wrapper.find('input');
    await input.setValue('  new task  ');

    const button = wrapper.find('button');
    await button.trigger('click');

    const emitted = wrapper.emitted().add;
    expect(emitted).toBeTruthy();
    expect(emitted[0]).toEqual(['new task']);
    expect(wrapper.vm.text).toBe('');
  });

  it('does not emit "add" when text is empty or only whitespace', async () => {
    const wrapper = mount(TodoInput);

    // Empty by default
    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted().add).toBeFalsy();

    // Whitespace only
    await wrapper.setData({ text: '   ' });
    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted().add).toBeFalsy();
  });
});

