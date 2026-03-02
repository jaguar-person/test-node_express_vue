import { mount } from '@vue/test-utils';
import BaseCheckbox from '@/components/base/BaseCheckbox.vue';

describe('BaseCheckbox.vue', () => {
  it('renders an input with type checkbox', () => {
    const wrapper = mount(BaseCheckbox);
    const input = wrapper.find('input');
    expect(input.attributes('type')).toBe('checkbox');
  });

  it('is checked when checked prop is true', () => {
    const wrapper = mount(BaseCheckbox, { propsData: { checked: true } });
    expect(wrapper.find('input').element.checked).toBe(true);
  });

  it('is unchecked when checked prop is false', () => {
    const wrapper = mount(BaseCheckbox, { propsData: { checked: false } });
    expect(wrapper.find('input').element.checked).toBe(false);
  });

  it('emits "change" with boolean value when toggled', async () => {
    const wrapper = mount(BaseCheckbox, { propsData: { checked: false } });
    const input = wrapper.find('input');
    await input.setChecked(true);
    expect(wrapper.emitted().change).toBeTruthy();
    expect(wrapper.emitted().change[0]).toEqual([true]);
  });
});
