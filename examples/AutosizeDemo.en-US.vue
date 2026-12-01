<script setup lang="ts">
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const text = ref('The height grows with the content and scrolls after the maximum rows.');
</script>

<template>
  <UTextarea
    v-model="text"
    :autosize="{ minRows: 2, maxRows: 6 }"
    show-count
    placeholder="Enter multiple lines"
    aria-label="Autosize content"
  >
    <template #suffix>Markdown supported</template>
  </UTextarea>
</template>
