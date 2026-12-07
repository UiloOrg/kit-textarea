<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const feedback = ref('');
</script>

<template>
  <div class="demo">
    <ULabel id="feedback-label" html-for="feedback" text="Feedback" />
    <UTextarea
      id="feedback"
      v-model="feedback"
      name="feedback"
      required
      :minlength="10"
      :maxlength="200"
      :show-count="false"
      autocomplete="off"
      spellcheck
      wrap="soft"
      inputmode="text"
      aria-labelledby="feedback-label"
      aria-describedby="feedback-hint"
      placeholder="Enter at least 10 characters"
    />
    <p id="feedback-hint" class="demo-hint">
      Up to 200 characters; the counter is hidden but the limit still applies.
    </p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: calc(460 * var(--uilo-unit));
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
