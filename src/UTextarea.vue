<script lang="ts">
/**
 * 多行输入尺寸。
 * @en Textarea size.
 */
export type TextareaSize = 'sm' | 'md' | 'lg';

/**
 * 自动高度配置。
 * @en Autosize options.
 */
export interface AutosizeOptions {
  /**
   * 最小行数。
   * @en Minimum number of rows.
   */
  minRows?: number;
  /**
   * 最大行数；超过后出现滚动条。
   * @en Maximum number of rows; overflow scrolls after this.
   */
  maxRows?: number;
}

/** 多行输入属性。 */
export interface Props {
  /**
   * 双向绑定值。
   * @default ''
   */
  modelValue?: string;
  /**
   * 初始行数。
   * @default 4
   */
  rows?: number;
  /** 占位文本。 */
  placeholder?: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否只读。
   * @default false
   */
  readonly?: boolean;
  /**
   * 错误态。
   * @default false
   */
  invalid?: boolean;
  /**
   * 缩放方向；自动高度时固定为 none。
   * @default 'vertical'
   * @en Resize direction; fixed to none when autosizing.
   */
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  /**
   * 自动高度；传对象可限制最小/最大行数。
   * @default false
   * @en Autosize; pass an object to limit min/max rows.
   */
  autosize?: boolean | AutosizeOptions;
  /**
   * 字符计数显示；默认在设置 maxlength 时显示。
   * @en Show the character count; defaults to on when maxlength is set.
   */
  showCount?: boolean;
  /**
   * 尺寸。
   * @default 'md'
   */
  size?: TextareaSize;
  /**
   * 最大字符数。
   * @en Maximum character count.
   */
  maxlength?: number;
  /**
   * 最小字符数。
   * @en Minimum character count.
   */
  minlength?: number;
  /**
   * 是否必填。
   * @default false
   * @en Whether required.
   */
  required?: boolean;
  /** 原生 id。 */
  id?: string;
  /** 原生 name。 */
  name?: string;
  /** 原生 autocomplete。 */
  autocomplete?: string;
  /**
   * 原生 spellcheck。
   * @en Native spellcheck.
   */
  spellcheck?: boolean;
  /**
   * 原生 wrap。
   * @en Native wrap.
   */
  wrap?: 'hard' | 'soft';
  /**
   * 原生 inputmode。
   * @en Native inputmode.
   */
  inputmode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search';
  /**
   * 无可见标签时的可访问名称。
   * @en Accessible name when no visible label is available.
   */
  ariaLabel?: string;
  /**
   * 关联可见标签的 id。
   * @en Id of the visible label.
   */
  ariaLabelledby?: string;
  /**
   * 关联提示或错误文本的 id。
   * @en Id of the hint or error text.
   */
  ariaDescribedby?: string;
}

/** 多行输入事件。 */
export interface Emits {
  /** 内容变化。 */
  'update:modelValue': [value: string];
  /** 原生输入事件。 */
  input: [value: string];
  /** 值提交变化。 */
  change: [value: string];
  /** 内容变化后触发。 */
  focus: [event: FocusEvent];
  /** 失焦后触发。 */
  blur: [event: FocusEvent];
}

/** 多行输入插槽。 */
export interface Slots {
  /**
   * 右下角内容，位于字数统计之后。
   * @en Content at the bottom right, after the character count.
   */
  suffix: () => unknown;
}

/** 多行输入实例。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
  /** 原生 textarea。 */
  textarea: HTMLTextAreaElement | null;
  /** 聚焦。 */
  focus: () => void;
  /** 失焦。 */
  blur: () => void;
  /** 选中文本。 */
  select: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps, useComponentSize } from '@uilo/kit-config';
import { computed, nextTick, onMounted, ref, useAttrs, useSlots, watch } from 'vue';

import type { HTMLAttributes } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: '',
  rows: 4,
  placeholder: '',
  disabled: false,
  readonly: false,
  invalid: false,
  resize: 'vertical',
  autosize: false,
  showCount: undefined,
  size: 'md',
  maxlength: undefined,
  minlength: undefined,
  required: false,
  id: undefined,
  name: '',
  autocomplete: '',
  spellcheck: undefined,
  wrap: undefined,
  inputmode: undefined,
  ariaLabel: '',
  ariaLabelledby: '',
  ariaDescribedby: '',
});
const emit = defineEmits<Emits>();

const props = useComponentProps('UTextarea', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UTextarea');

defineOptions({ inheritAttrs: false });
defineSlots<Slots>();

const slots = useSlots();
const attrs = useAttrs();
const root = ref<HTMLElement>();
const textarea = ref<HTMLTextAreaElement>();
const rootAttrs = computed(() => ({
  class: attrs.class as HTMLAttributes['class'],
  style: attrs.style as HTMLAttributes['style'],
}));
const controlAttrs = computed(() => {
  const rest = { ...attrs };
  delete rest.class;
  delete rest.style;
  return rest;
});

const model = computed({
  get: () => props.modelValue ?? '',
  set: (value: string) => emit('update:modelValue', value),
});

const length = computed(() => model.value.length);
const showCounter = computed(() => props.showCount ?? props.maxlength !== undefined);
const countText = computed(() =>
  props.maxlength === undefined ? String(length.value) : `${length.value} / ${props.maxlength}`,
);
const effectiveResize = computed(() => (props.autosize ? 'none' : props.resize));

const resizeTextarea = (): void => {
  const element = textarea.value;
  if (!element) return;
  if (!props.autosize) {
    element.style.height = '';
    element.style.overflowY = '';
    return;
  }
  element.style.height = 'auto';
  const style = getComputedStyle(element);
  const border =
    Number.parseFloat(style.borderTopWidth) + Number.parseFloat(style.borderBottomWidth);
  const lineHeight = Number.parseFloat(style.lineHeight) || 20;
  const padding = Number.parseFloat(style.paddingTop) + Number.parseFloat(style.paddingBottom);
  const options = typeof props.autosize === 'object' ? props.autosize : {};
  const minRows = options.minRows ?? props.rows;
  const maxRows = options.maxRows;
  const minHeight = lineHeight * minRows + padding + border;
  const maxHeight = maxRows ? lineHeight * maxRows + padding + border : Number.POSITIVE_INFINITY;
  const next = Math.min(Math.max(element.scrollHeight + border, minHeight), maxHeight);
  element.style.height = `${next}px`;
  element.style.overflowY = element.scrollHeight + border > maxHeight ? 'auto' : 'hidden';
};

watch(
  () => [model.value, props.autosize, props.rows, props.size, props.maxlength],
  () => void nextTick(resizeTextarea),
);
onMounted(resizeTextarea);

const focus = (): void => textarea.value?.focus();
const blur = (): void => textarea.value?.blur();
const select = (): void => textarea.value?.select();

defineExpose({ root, textarea, focus, blur, select });
</script>

<template>
  <div
    v-bind="rootAttrs"
    ref="root"
    class="u-textarea"
    :class="[
      `u-textarea--${resolvedSize}`,
      {
        'is-disabled': disabled,
        'is-readonly': readonly,
        'is-invalid': invalid,
        'is-autosize': autosize,
      },
    ]"
  >
    <textarea
      v-bind="controlAttrs"
      :id="id"
      ref="textarea"
      v-model="model"
      class="u-textarea__control"
      :rows="rows"
      :name="name || undefined"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxlength"
      :minlength="minlength"
      :required="required"
      :autocomplete="autocomplete || undefined"
      :spellcheck="spellcheck"
      :wrap="wrap"
      :inputmode="inputmode"
      :aria-label="ariaLabel || undefined"
      :aria-labelledby="ariaLabelledby || undefined"
      :aria-describedby="ariaDescribedby || undefined"
      :aria-invalid="invalid ? 'true' : undefined"
      :aria-required="required ? 'true' : undefined"
      :style="{ resize: effectiveResize }"
      @input="emit('input', ($event.target as HTMLTextAreaElement).value)"
      @change="emit('change', ($event.target as HTMLTextAreaElement).value)"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
    />
    <div v-if="showCounter || slots.suffix" class="u-textarea__footer">
      <span v-if="showCounter" class="u-textarea__count">{{ countText }}</span>
      <span v-if="slots.suffix" class="u-textarea__suffix"><slot name="suffix" /></span>
    </div>
  </div>
</template>

<style scoped>
.u-textarea {
  position: relative;
  display: block;
  width: 100%;
}

.u-textarea__control {
  display: block;
  width: 100%;
  min-height: calc(var(--uilo-control-height-md) * 2);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-input-md);
  line-height: var(--uilo-line-height-body);
  transition:
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    background-color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-textarea--sm .u-textarea__control {
  padding: var(--uilo-space-2);
  font-size: var(--uilo-font-size-input-sm);
}

.u-textarea--lg .u-textarea__control {
  padding: var(--uilo-space-3) var(--uilo-space-4);
  font-size: var(--uilo-font-size-input-lg);
}

.u-textarea__control:hover:not(:disabled) {
  border-color: var(--uilo-color-border-strong);
}

.u-textarea__control:focus-visible {
  border-color: var(--uilo-color-action-primary);
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-pixel-offset);
}

.u-textarea.is-invalid .u-textarea__control {
  border-color: var(--uilo-color-state-danger);
}

.u-textarea.is-disabled .u-textarea__control {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
}

.u-textarea.is-autosize .u-textarea__control {
  overflow-y: hidden;
}

.u-textarea__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--uilo-space-2);
  margin-top: var(--uilo-space-1);
}

.u-textarea__count {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  font-variant-numeric: tabular-nums;
}

.u-textarea__suffix {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
