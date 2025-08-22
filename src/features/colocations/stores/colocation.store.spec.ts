import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';
import { useColocationStore } from './colocation.store.ts';
import type { ColocationDto } from '../dtos/colocation.dto';

describe('Colocation Store', () => {
  let colocationStore: ReturnType<typeof useColocationStore>;

  const mockColocations: ColocationDto[] = [
    { id: 1, name: 'Coloc 1', members: [] } as unknown as ColocationDto,
    { id: 2, name: 'Coloc 2', members: [] } as unknown as ColocationDto,
  ];

  beforeEach(() => {
    setActivePinia(createPinia());
    colocationStore = useColocationStore();
  });

  it('should initialize with default state', () => {
    expect(colocationStore.colocations).toEqual([]);
    expect(colocationStore.selectedColocation).toBeNull();
    expect(colocationStore.colocationLoaded).toBe(false);
  });

  it('should set colocations', () => {
    colocationStore.setColocations(mockColocations);
    expect(colocationStore.colocations).toEqual(mockColocations);
  });

  it('should set selected colocation if id exists', () => {
    colocationStore.setColocations(mockColocations);
    colocationStore.setSelectedColocation(2);
    expect(colocationStore.selectedColocation).toEqual(mockColocations[1]);
  });

  it('should not set selected colocation if id does not exist', () => {
    colocationStore.setColocations(mockColocations);
    colocationStore.setSelectedColocation(999);
    expect(colocationStore.selectedColocation).toBeNull();
  });

  it('should set colocationLoaded flag', () => {
    colocationStore.setColocationLoaded(true);
    expect(colocationStore.colocationLoaded).toBe(true);

    colocationStore.setColocationLoaded(false);
    expect(colocationStore.colocationLoaded).toBe(false);
  });
});
