import { defineStore } from 'pinia';
import type { Nullable } from '../../../types/nullable.type.ts';
import type { ColocationTaskDto } from '../dtos/colocation-task.dto.ts';
import {
  colocationTaskGateway,
  userTaskPreferenceGateway,
} from '../../../config/gateways.config.ts';
import { ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum.ts';
import type { CreateColocationTaskDto } from '../dtos/create-colocation-task.dto.ts';
import { useAuthStore } from '../../auth/stores/auth.store.ts';
import type { UpdateColocationTaskDto } from '../dtos/update-colocation-task.dto.ts';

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
    myTasks(state) {
      const authStore = useAuthStore();
      const connectedUserUd = authStore.connectedUser?.id;

      return state.tasks
        .filter((t) => t.assignedToId === connectedUserUd)
        .sort((a, b) => {
          // Tri par statut : TODO en premier, DONE en dernier
          if (
            a.status === ColocationTaskStatusEnum.TODO &&
            b.status === ColocationTaskStatusEnum.DONE
          )
            return -1;
          if (
            a.status === ColocationTaskStatusEnum.DONE &&
            b.status === ColocationTaskStatusEnum.TODO
          )
            return 1;
          return 0;
        });
    },
    allTasks(state) {
      return state.tasks.sort((a, b) => {
        // Tri par statut : TODO en premier, DONE en dernier
        if (
          a.status === ColocationTaskStatusEnum.TODO &&
          b.status === ColocationTaskStatusEnum.DONE
        )
          return -1;
        if (
          a.status === ColocationTaskStatusEnum.DONE &&
          b.status === ColocationTaskStatusEnum.TODO
        )
          return 1;
        return 0;
      });
    },
    totalDoneTasks(state) {
      return state.tasks.filter((t) => t.status === ColocationTaskStatusEnum.DONE).length;
    },
    recurrentTasks(state) {
      return state.tasks.filter((t) => t.isRecurrent);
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
    async updateTask(taskId: number, dto: UpdateColocationTaskDto) {
      if (!this.selectedColocationId) return;

      await colocationTaskGateway.update(this.selectedColocationId, taskId, dto);

      const task = this.tasks.find((t) => t.id === taskId);
      if (!task) return;

      Object.assign(task, {
        ...(dto.assignToId !== undefined && { assignedToId: dto.assignToId }),
        ...(dto.title !== undefined && { title: dto.title }),
        ...(dto.description !== undefined && { description: dto.description }),
        ...(dto.dueDate !== undefined && { dueDate: dto.dueDate.toDateString() }),
      });

      this.tasks = this.tasks.map((t) => (t.id === taskId ? task : t));
    },
    async deleteTask(taskId: number) {
      // todo: Should throw an error
      if (!this.selectedColocationId) return;
      await colocationTaskGateway.delete(this.selectedColocationId, taskId);
      this.tasks = this.tasks.filter((t) => t.id !== taskId);
    },
    async changeTaskUserPreference(taskId: number, userId: number, isOptedIn: boolean) {
      // todo: Should throw an error
      if (!this.selectedColocationId) return;
      const updatedPreference = await userTaskPreferenceGateway.changeUserTaskPreferencesUseCase(
        this.selectedColocationId,
        taskId,
        userId,
        isOptedIn
      );
      console.log(updatedPreference);
    },
  },
});
