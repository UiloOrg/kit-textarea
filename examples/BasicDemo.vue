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
  max-width: var(--uilo-size-420);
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
