import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';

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

describe('UTextarea advanced', () => {
  it('透传原生属性并支持 ARIA 关联', () => {
    const wrapper = mount(UTextarea, {
      props: {
        modelValue: '',
        required: true,
        minlength: 5,
        maxlength: 100,
        ariaLabel: '反馈',
        ariaLabelledby: 'feedback-label',
        ariaDescribedby: 'feedback-hint',
        spellcheck: false,
        wrap: 'soft',
        inputmode: 'text',
      },
      attrs: { 'data-test': 'feedback', class: 'custom-textarea' },
    });
    const textarea = wrapper.find('textarea');
    expect(wrapper.classes()).toContain('custom-textarea');
    expect(textarea.attributes('required')).toBeDefined();
    expect(textarea.attributes('minlength')).toBe('5');
    expect(textarea.attributes('maxlength')).toBe('100');
    expect(textarea.attributes('aria-label')).toBe('反馈');
    expect(textarea.attributes('aria-labelledby')).toBe('feedback-label');
    expect(textarea.attributes('aria-describedby')).toBe('feedback-hint');
    expect(textarea.attributes('aria-required')).toBe('true');
    expect(textarea.attributes('spellcheck')).toBe('false');
    expect(textarea.attributes('wrap')).toBe('soft');
    expect(textarea.attributes('inputmode')).toBe('text');
    expect(textarea.attributes('data-test')).toBe('feedback');
  });

  it('showCount 可独立显示或隐藏计数', async () => {
    const counted = mount(UTextarea, { props: { modelValue: 'abc', showCount: true } });
    expect(counted.find('.u-textarea__count').text()).toBe('3');

    const hidden = mount(UTextarea, {
      props: { modelValue: 'abc', maxlength: 10, showCount: false },
    });
    expect(hidden.find('.u-textarea__count').exists()).toBe(false);
  });

  it('自动高度随内容增长并禁用缩放', async () => {
    const wrapper = mount(UTextarea, {
      props: { modelValue: 'one line', autosize: { minRows: 2, maxRows: 8 } },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea').element as HTMLTextAreaElement;
    expect(textarea.style.resize).toBe('none');
    await vi.waitFor(() => expect(textarea.style.height).not.toBe(''));
    const initial = Number.parseFloat(textarea.style.height);
    await wrapper.setProps({
      modelValue: Array.from({ length: 8 }, (_, i) => `line ${i}`).join('\n'),
    });
    await vi.waitFor(() =>
      expect(Number.parseFloat(textarea.style.height)).toBeGreaterThan(initial),
    );
    wrapper.unmount();
  });

  it('尺寸、只读与后缀插槽', () => {
    const wrapper = mount(UTextarea, {
      props: { modelValue: 'text', size: 'lg', readonly: true },
      slots: { suffix: '支持 Markdown' },
    });
    expect(wrapper.classes()).toContain('u-textarea--lg');
    expect(wrapper.classes()).toContain('is-readonly');
    expect(wrapper.find('.u-textarea__suffix').text()).toBe('支持 Markdown');
    expect(wrapper.find('textarea').attributes('readonly')).toBeDefined();
  });

  it('暴露 focus、select 与 blur', () => {
    const wrapper = mount(UTextarea, {
      props: { modelValue: 'abcdef' },
      attachTo: document.body,
    });
    const vm = wrapper.vm as unknown as {
      focus: () => void;
      blur: () => void;
      select: () => void;
    };
    const textarea = wrapper.find('textarea').element as HTMLTextAreaElement;
    vm.focus();
    expect(document.activeElement).toBe(textarea);
    vm.select();
    expect(textarea.selectionStart).toBe(0);
    expect(textarea.selectionEnd).toBe(6);
    vm.blur();
    expect(document.activeElement).not.toBe(textarea);
    wrapper.unmount();
  });
});
