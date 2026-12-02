import type {
  Props as UTextareaProps,
  Emits as UTextareaEmits,
  Slots as UTextareaSlots,
} from './UTextarea.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UTextarea?: UiloComponentDefault<UTextareaProps, UTextareaEmits, UTextareaSlots>;
  }
}
