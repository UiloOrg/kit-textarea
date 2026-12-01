<script setup lang="ts">
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const feedback = ref('');
</script>

<template>
  <div class="demo">
    <label id="feedback-label" class="demo-label" for="feedback">Feedback</label>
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
  max-width: 460px;
}

.demo-label {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
