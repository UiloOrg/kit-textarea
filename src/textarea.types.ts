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
