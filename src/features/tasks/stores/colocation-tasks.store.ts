import { defineStore } from 'pinia';
import type { Nullable } from '../../../types/nullable.type.ts';
import type { ColocationTaskDto } from '../dtos/colocation-task.dto.ts';
import { colocationTaskGateway } from '../../../config/gateways.config.ts';
import type { ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum.ts';
import type { CreateColocationTaskDto } from '../dtos/create-colocation-task.dto.ts';

interface ColocationTasksStoreInterface {
  selectedColocationId: Nullable<number>;
  tasks: ColocationTaskDto[];
}

export const useColocationTasksStore = defineStore('colocation-tasks', {
  state: (): ColocationTasksStoreInterface => ({
    selectedColocationId: null,
    tasks: [],
  }),
  getters: {
    todoTasks(state): ColocationTaskDto[] {
      return state.tasks.filter((t) => t.status === 'todo');
    },
    doingTasks(state) {
      return state.tasks.filter((t) => t.status === 'doing');
    },
    doneTasks(state) {
      return state.tasks.filter((t) => t.status === 'done');
    },
  },
  actions: {
    setSelectedColocationId(id: number) {
      this.selectedColocationId = id;
    },
    async fetchTasks() {
      // todo: Should throw an error
      if (!this.selectedColocationId) return;
      this.tasks = await colocationTaskGateway.get(this.selectedColocationId);
    },
    async updateTaskStatus(taskId: number, status: ColocationTaskStatusEnum) {
      // todo: Should throw an error
      if (!this.selectedColocationId) return;
      await colocationTaskGateway.updateStatus(this.selectedColocationId, taskId, status);
      this.tasks = this.tasks.map((t) => (t.id === taskId ? { ...t, status } : t));
    },
    async createTask(dto: CreateColocationTaskDto) {
      // todo: Should throw an error
      if (!this.selectedColocationId) return;
      const createdTask = await colocationTaskGateway.create(this.selectedColocationId, dto);
      this.tasks = [...this.tasks, createdTask];
    },
  },
});
