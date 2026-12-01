<script setup lang="ts">
import { ref } from 'vue';

import { UTextarea } from '@uilo/kit-textarea';

const text = ref('自动高度会随内容增长，达到最大行数后出现滚动条。');
</script>

<template>
  <UTextarea
    v-model="text"
    :autosize="{ minRows: 2, maxRows: 6 }"
    show-count
    placeholder="输入多行内容"
    aria-label="自动高度内容"
  >
    <template #suffix>支持 Markdown</template>
  </UTextarea>
</template>
