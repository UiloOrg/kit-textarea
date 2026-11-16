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
