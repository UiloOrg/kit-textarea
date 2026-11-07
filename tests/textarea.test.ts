import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import UTextarea from '../src/UTextarea.vue';

describe('UTextarea', () => {
  it('双向绑定并显示字数', async () => {
    const wrapper = mount(UTextarea, { props: { modelValue: 'ab', maxlength: 10 } });
    expect(wrapper.text()).toContain('2 / 10');
    await wrapper.find('textarea').setValue('abcd');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['abcd']);
  });

  it('透传行数与禁用/无效态', () => {
    const wrapper = mount(UTextarea, { props: { rows: 6, invalid: true, disabled: true } });
    expect(wrapper.find('textarea').attributes('rows')).toBe('6');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['is-invalid', 'is-disabled']));
  });
});
