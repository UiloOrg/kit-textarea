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
