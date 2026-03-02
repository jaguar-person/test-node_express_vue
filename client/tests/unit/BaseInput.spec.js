import { mount } from '@vue/test-utils';
import BaseInput from '@/components/base/BaseInput.vue';

describe('BaseInput.vue', () => {
  it('renders with value and placeholder', () => {
    const wrapper = mount(BaseInput, {
      propsData: { value: 'hello', placeholder: 'Enter text' },
    });
    const input = wrapper.find('input');
    expect(input.element.value).toBe('hello');
    expect(input.attributes('placeholder')).toBe('Enter text');
  });

  it('emits "input" with new value on user input', async () => {
    const wrapper = mount(BaseInput, { propsData: { value: '' } });
    const input = wrapper.find('input');
    await input.setValue('new value');
    expect(wrapper.emitted().input).toBeTruthy();
    expect(wrapper.emitted().input[0]).toEqual(['new value']);
  });

  it('has base-input class for styling', () => {
    const wrapper = mount(BaseInput);
    expect(wrapper.find('input').classes()).toContain('base-input');
  });
});
