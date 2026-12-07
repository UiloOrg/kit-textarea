<script setup lang="ts">
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const notes = ref('Read-only content');
const small = ref('Small');
const medium = ref('Default');
const large = ref('Large');
</script>

<template>
  <div class="textarea-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Readonly and fixed size</h3>
      <UTextarea v-model="notes" name="notes" readonly resize="none" :rows="3" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Sizes</h3>
      <UTextarea v-model="small" size="sm" :rows="2" />
      <UTextarea v-model="medium" size="md" :rows="2" />
      <UTextarea v-model="large" size="lg" :rows="2" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Footer slot</h3>
      <UTextarea v-model="notes" :rows="3" show-count>
        <template #suffix>Markdown supported</template>
      </UTextarea>
    </section>
  </div>
</template>

<style scoped>
.textarea-features {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
