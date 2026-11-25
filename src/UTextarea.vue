<script lang="ts">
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
   * 缩放方向。
   * @default 'vertical'
   */
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  /** 最大字符数并显示计数。 */
  maxlength?: number;
  /** 原生 id。 */
  id?: string;
  /** 原生 name。 */
  name?: string;
}

/** 多行输入事件。 */
export interface Emits {
  /** 内容变化。 */
  'update:modelValue': [value: string];
  /** 原生输入事件。 */
  input: [value: string];
  /** 值提交变化。 */
  change: [value: string];
}

/** 多行输入插槽。 */
export interface Slots {
  /**
   * 右下角内容，位于字数统计之后。
   * @en Content at the bottom right, after the character count.
   */
  suffix: () => unknown;
}
</script>

<script setup lang="ts">
import { computed, useSlots } from 'vue';

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  rows: 4,
  placeholder: '',
  disabled: false,
  readonly: false,
  invalid: false,
  resize: 'vertical',
});

const emit = defineEmits<Emits>();
defineSlots<Slots>();
const slots = useSlots();

const model = computed({
  get: () => props.modelValue ?? '',
  set: (value: string) => emit('update:modelValue', value),
});

const length = computed(() => model.value.length);
</script>

<template>
  <div class="u-textarea" :class="{ 'is-disabled': disabled, 'is-invalid': invalid }">
    <textarea
      :id="id"
      v-model="model"
      class="u-textarea__control"
      :rows="rows"
      :name="name"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxlength"
      v-bind="invalid ? { 'aria-invalid': 'true' } : {}"
      :style="{ resize }"
      @input="emit('input', ($event.target as HTMLTextAreaElement).value)"
      @change="emit('change', ($event.target as HTMLTextAreaElement).value)"
    />
    <div v-if="maxlength || slots.suffix" class="u-textarea__footer">
      <span v-if="maxlength" class="u-textarea__count">{{ length }} / {{ maxlength }}</span>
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
  border: 1px solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-body);
  transition: border-color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-textarea__control:focus {
  border-color: var(--uilo-color-action-primary);
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: 1px;
}

.u-textarea.is-invalid .u-textarea__control {
  border-color: var(--uilo-color-state-danger);
}

.u-textarea.is-disabled .u-textarea__control {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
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
}

.u-textarea__suffix {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
