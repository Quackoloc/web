import type { ColocationDto } from '../dtos/colocation.dto.ts';
import type { Nullable } from '../types/nullable.type.ts';
import { defineStore } from 'pinia';

interface ColocationStoreInterface {
  colocations: ColocationDto[];
  selectedColocation: Nullable<ColocationDto>;
  colocationLoaded: boolean;
}

export const useColocationStore = defineStore('colocation', {
  state: (): ColocationStoreInterface => ({
    selectedColocation: null,
    colocations: [],
    colocationLoaded: false,
  }),
  getters: {},
  actions: {
    setColocations(colocations: ColocationDto[]) {
      this.colocations = colocations;
      // While we only have one colocation for now we can set the first one as selected
      this.selectColocation(colocations[0].id);
    },
    selectColocation(colocationId: number) {
      const colocationToSet = this.colocations.find((colocation) => colocation.id === colocationId);
      if (!colocationToSet) return;
      this.selectedColocation = colocationToSet;
    },
    setColocationLoaded(loaded: boolean) {
      this.colocationLoaded = loaded;
    },
  },
});
