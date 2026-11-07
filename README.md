# UTextarea 多行输入

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

多行文本输入，支持字数统计、缩放方向与无效态。

- 分类：表单
- 起始版本：0.1.0
- 文档：[textarea](../../../docs/components/textarea.md)

## 安装

```bash
pnpm add @uilo/kit-textarea
```

按需引入样式：

```ts
import '@uilo/kit-textarea/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const notes = ref('首个版本，支持 Windows 与 macOS。');
</script>

<template>
  <div class="demo">
    <UFormField label="更新说明" hint="最多 200 字" html-for="notes">
      <UTextarea id="notes" v-model="notes" :maxlength="200" :rows="5" />
    </UFormField>
    <UTextarea model-value="禁用状态" disabled :rows="3" />
    <UTextarea model-value="错误状态" invalid :rows="3" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: 420px;
}
</style>
```

## API

### 属性

| 属性           | 类型      | 默认值     | 说明                   |
| -------------- | --------- | ---------- | ---------------------- |
| `modelValue?`  | `string`  | `''`       | 双向绑定值。           |
| `rows?`        | `number`  | `4`        | 初始行数。             |
| `placeholder?` | `string`  | `—`        | 占位文本。             |
| `disabled?`    | `boolean` | `false`    | 是否禁用。             |
| `readonly?`    | `boolean` | `false`    | 是否只读。             |
| `invalid?`     | `boolean` | `false`    | 错误态。               |
| `resize?`      | `'none'   | 'vertical' | 'horizontal'           | 'both'` | `'vertical'` | 缩放方向。 |
| `maxlength?`   | `number`  | `—`        | 最大字符数并显示计数。 |
| `id?`          | `string`  | `—`        | 原生 id。              |
| `name?`        | `string`  | `—`        | 原生 name。            |

### 事件

| 事件                | 参数              | 说明           |
| ------------------- | ----------------- | -------------- |
| `update:modelValue` | `[value: string]` | 内容变化。     |
| `input`             | `[value: string]` | 原生输入事件。 |
| `change`            | `[value: string]` | 值提交变化。   |

## 示例

- `BasicDemo.vue`：基础用法
