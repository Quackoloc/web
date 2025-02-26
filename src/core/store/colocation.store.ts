import { reactive } from 'vue';
import type { ColocationDto } from '../dtos/colocation.dto.ts';

export const colocationStore = reactive({
  colocation: {} as ColocationDto,
});
