# UTextarea Textarea

English | [简体中文](https://github.com/UiloOrg/kit-textarea/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Multi-line text input with character count, resize direction and invalid state.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-textarea](https://github.com/UiloOrg/kit-textarea)
- Documentation：[uilo.dev/components/textarea](https://uilo.dev/components/textarea)

## Install

```bash
pnpm add @uilo/kit-textarea
```

## Usage

```ts
import { UTextarea } from '@uilo/kit-textarea';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const notes = ref('First release with Windows and macOS support.');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic textarea</h3>
      <UFormField label="Release notes" hint="Up to 200 characters" html-for="notes">
        <UTextarea id="notes" v-model="notes" :maxlength="200" :rows="5" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <UTextarea model-value="Disabled state" disabled :rows="3" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Invalid</h3>
      <UTextarea model-value="Error state" invalid :rows="3" />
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

### Readonly and fixed size

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const notes = ref('Read-only content');
</script>

<template>
  <div class="textarea-features">
    <UTextarea v-model="notes" name="notes" readonly resize="none" :rows="3" />
  </div>
</template>
```

## API

### Props

| Prop           | Type                                             | Default      | Description                                  |
| -------------- | ------------------------------------------------ | ------------ | -------------------------------------------- |
| `modelValue?`  | `string`                                         | `''`         | Bound value.                                 |
| `rows?`        | `number`                                         | `4`          | Initial row count.                           |
| `placeholder?` | `string`                                         | `—`          | Placeholder text.                            |
| `disabled?`    | `boolean`                                        | `false`      | Whether interaction is disabled.             |
| `readonly?`    | `boolean`                                        | `false`      | Read-only.                                   |
| `invalid?`     | `boolean`                                        | `false`      | Invalid state.                               |
| `resize?`      | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | `'vertical'` | Resize direction.                            |
| `maxlength?`   | `number`                                         | `—`          | Maximum character count with a live counter. |
| `id?`          | `string`                                         | `—`          | Native id.                                   |
| `name?`        | `string`                                         | `—`          | Native name.                                 |

### Events

| Event               | Payload           | Description                          |
| ------------------- | ----------------- | ------------------------------------ |
| `update:modelValue` | `[value: string]` | Emitted when the content changes.    |
| `input`             | `[value: string]` | Native input event.                  |
| `change`            | `[value: string]` | Emitted when the value is committed. |

### Slots

| Slot     | Payload | Description                                             |
| -------- | ------- | ------------------------------------------------------- |
| `suffix` | —       | Content at the bottom right, after the character count. |
