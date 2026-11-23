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
