# UTextarea 多行输入

[English](https://github.com/UiloOrg/kit-textarea/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

多行文本输入，支持字数统计、缩放方向与无效态。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-textarea](https://github.com/UiloOrg/kit-textarea)
- 文档：[uilo.dev/zh-CN/components/textarea](https://uilo.dev/zh-CN/components/textarea)

## 安装

```bash
pnpm add @uilo/kit-textarea
```

## 使用

```ts
import { UTextarea } from '@uilo/kit-textarea';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const notes = ref('首个版本，支持 Windows 与 macOS。');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">基础文本域</h3>
      <UFormField label="更新说明" hint="最多 200 字" html-for="notes">
        <UTextarea id="notes" v-model="notes" :maxlength="200" :rows="5" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <UTextarea model-value="禁用状态" disabled :rows="3" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">错误状态</h3>
      <UTextarea model-value="错误状态" invalid :rows="3" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: 420px;
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### 只读与固定尺寸

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const notes = ref('只读内容');
</script>

<template>
  <div class="textarea-features">
    <UTextarea v-model="notes" name="notes" readonly resize="none" :rows="3" />
  </div>
</template>
```

## API

### 属性

| 属性           | 类型                                             | 默认值       | 说明                   |
| -------------- | ------------------------------------------------ | ------------ | ---------------------- |
| `modelValue?`  | `string`                                         | `''`         | 双向绑定值。           |
| `rows?`        | `number`                                         | `4`          | 初始行数。             |
| `placeholder?` | `string`                                         | `—`          | 占位文本。             |
| `disabled?`    | `boolean`                                        | `false`      | 是否禁用。             |
| `readonly?`    | `boolean`                                        | `false`      | 是否只读。             |
| `invalid?`     | `boolean`                                        | `false`      | 错误态。               |
| `resize?`      | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | `'vertical'` | 缩放方向。             |
| `maxlength?`   | `number`                                         | `—`          | 最大字符数并显示计数。 |
| `id?`          | `string`                                         | `—`          | 原生 id。              |
| `name?`        | `string`                                         | `—`          | 原生 name。            |

### 事件

| 事件                | 参数              | 说明           |
| ------------------- | ----------------- | -------------- |
| `update:modelValue` | `[value: string]` | 内容变化。     |
| `input`             | `[value: string]` | 原生输入事件。 |
| `change`            | `[value: string]` | 值提交变化。   |

### 插槽

| 插槽     | 参数 | 说明                           |
| -------- | ---- | ------------------------------ |
| `suffix` | —    | 右下角内容，位于字数统计之后。 |
