import { mount } from '@vue/test-utils';
import BaseButton from '@/components/base/BaseButton.vue';

describe('BaseButton.vue', () => {
  it('renders slot content', () => {
    const wrapper = mount(BaseButton, {
      slots: { default: 'Click me' },
    });
    expect(wrapper.text()).toBe('Click me');
  });

  it('emits "click" when clicked', async () => {
    const wrapper = mount(BaseButton, { slots: { default: 'Add' } });
    await wrapper.trigger('click');
    expect(wrapper.emitted().click).toHaveLength(1);
  });

  it('defaults to type="button" and color green', () => {
    const wrapper = mount(BaseButton);
    expect(wrapper.attributes('type')).toBe('button');
    expect(wrapper.classes()).toContain('base-button');
    expect(wrapper.classes()).not.toContain('red');
  });

  it('applies type prop', () => {
    const wrapper = mount(BaseButton, { propsData: { type: 'submit' } });
    expect(wrapper.attributes('type')).toBe('submit');
  });

  it('applies red class when color is red', () => {
    const wrapper = mount(BaseButton, { propsData: { color: 'red' } });
    expect(wrapper.classes()).toContain('red');
    expect(wrapper.classes()).toContain('base-button');
  });
});
