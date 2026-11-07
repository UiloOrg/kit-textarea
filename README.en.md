# UTextarea Textarea

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Multi-line text input with character count, resize direction and invalid state.

- Category：Form
- Since：0.1.0
- Docs：[textarea](../../../docs/en/components/textarea.md)

## Install

```bash
pnpm add @uilo/kit-textarea
```

Import styles：

```ts
import '@uilo/kit-textarea/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const notes = ref('First release with Windows and macOS support.');
</script>

<template>
  <div class="demo">
    <UFormField label="Release notes" hint="Up to 200 characters" html-for="notes">
      <UTextarea id="notes" v-model="notes" :maxlength="200" :rows="5" />
    </UFormField>
    <UTextarea model-value="Disabled state" disabled :rows="3" />
    <UTextarea model-value="Error state" invalid :rows="3" />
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

### Props

| Prop           | Type      | Default    | Description                                  |
| -------------- | --------- | ---------- | -------------------------------------------- |
| `modelValue?`  | `string`  | `''`       | Bound value.                                 |
| `rows?`        | `number`  | `4`        | Initial row count.                           |
| `placeholder?` | `string`  | `—`        | Placeholder text.                            |
| `disabled?`    | `boolean` | `false`    | Whether interaction is disabled.             |
| `readonly?`    | `boolean` | `false`    | Read-only.                                   |
| `invalid?`     | `boolean` | `false`    | Invalid state.                               |
| `resize?`      | `'none'   | 'vertical' | 'horizontal'                                 | 'both'` | `'vertical'` | Resize direction. |
| `maxlength?`   | `number`  | `—`        | Maximum character count with a live counter. |
| `id?`          | `string`  | `—`        | Native id.                                   |
| `name?`        | `string`  | `—`        | Native name.                                 |

### Events

| Event               | Payload           | Description                          |
| ------------------- | ----------------- | ------------------------------------ |
| `update:modelValue` | `[value: string]` | Emitted when the content changes.    |
| `input`             | `[value: string]` | Native input event.                  |
| `change`            | `[value: string]` | Emitted when the value is committed. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
