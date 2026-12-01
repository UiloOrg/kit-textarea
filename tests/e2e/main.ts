import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import AccessibilityDemo from '../../examples/AccessibilityDemo.vue';
import AutosizeDemo from '../../examples/AutosizeDemo.vue';
import BasicDemo from '../../examples/BasicDemo.vue';
import FeaturesDemo from '../../examples/FeaturesDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['features', FeaturesDemo],
  ['autosize', AutosizeDemo],
  ['accessibility', AccessibilityDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}
