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
