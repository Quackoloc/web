import { beforeEach, describe, expect, it, type Mock, vi } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useColocationTasksStore } from './colocation-tasks.store.ts';
import { useAuthStore } from '../../auth/stores/auth.store';
import { ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum';
import type { ColocationTaskDto } from '../dtos/colocation-task.dto';
import type { UpdateColocationTaskDto } from '../dtos/update-colocation-task.dto';
import { colocationTaskGateway, userTaskPreferenceGateway } from '../../../config/gateways.config';
import { ColocationTaskPriorityEnum } from '../enums/colocation-task-priority.enum.ts';

vi.mock('../../../config/gateways.config.ts', () => ({
  colocationTaskGateway: {
    get: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    updateStatus: vi.fn(),
    delete: vi.fn(),
  },
  userTaskPreferenceGateway: {
    changeUserTaskPreferencesUseCase: vi.fn(),
  },
}));

vi.mock('../../auth/stores/auth.store', () => ({
  useAuthStore: vi.fn(),
}));

describe('ColocationTasksStore', () => {
  let store: ReturnType<typeof useColocationTasksStore>;
  let mockAuthStore: ReturnType<typeof useAuthStore>;

  const mockTasks: ColocationTaskDto[] = [
    {
      id: 1,
      title: 'Do the dishes',
      description: 'Clean all dishes',
      assignedToId: 1,
      status: ColocationTaskStatusEnum.TODO,
      isRecurrent: false,
      dueDate: '2024-01-15',
      priority: ColocationTaskPriorityEnum.LOW,
      colocationId: 1,
      userTaskPreferences: [],
    },
    {
      id: 2,
      title: 'Take out the trash',
      description: 'Tuesday trash',
      assignedToId: 2,
      status: ColocationTaskStatusEnum.DONE,
      isRecurrent: true,
      dueDate: '2024-01-16',
      priority: ColocationTaskPriorityEnum.LOW,
      colocationId: 1,
      userTaskPreferences: [],
    },
    {
      id: 3,
      title: 'Clean the bathroom',
      description: 'Deep cleaning',
      assignedToId: 1,
      status: ColocationTaskStatusEnum.TODO,
      isRecurrent: false,
      dueDate: '2024-01-17',
      priority: ColocationTaskPriorityEnum.LOW,
      colocationId: 1,
      userTaskPreferences: [],
    },
  ];

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useColocationTasksStore();

    mockAuthStore = { connectedUser: { id: 1 } } as never;
    vi.mocked(useAuthStore).mockReturnValue(mockAuthStore);

    vi.clearAllMocks();
  });

  describe('Initial state', () => {
    it('should have the correct initial state', () => {
      expect(store.selectedColocationId).toBeNull();
      expect(store.tasks).toEqual([]);
    });
  });

  describe('Getters', () => {
    beforeEach(() => {
      store.tasks = mockTasks;
    });

    describe('myTasks', () => {
      it("should return the connected user's tasks sorted", () => {
        const myTasks = store.myTasks;

        expect(myTasks).toHaveLength(2);
        expect(myTasks[0].id).toBe(1);
        expect(myTasks[1].id).toBe(3);
        expect(myTasks.every((task) => task.assignedToId === 1)).toBe(true);
      });

      it('should return an empty array if no user is connected', () => {
        mockAuthStore.connectedUser = null;

        const myTasks = store.myTasks;
        expect(myTasks).toEqual([]);
      });
    });

    describe('allTasks', () => {
      it('should return all tasks sorted by status', () => {
        const allTasks = store.allTasks;

        expect(allTasks).toHaveLength(3);
        expect(allTasks[0].status).toBe(ColocationTaskStatusEnum.TODO);
        expect(allTasks[1].status).toBe(ColocationTaskStatusEnum.TODO);
        expect(allTasks[2].status).toBe(ColocationTaskStatusEnum.DONE);
      });
    });

    describe('totalDoneTasks', () => {
      it('should count the number of completed tasks', () => {
        expect(store.totalDoneTasks).toBe(1);
      });
    });

    describe('recurrentTasks', () => {
      it('should return the recurrent tasks', () => {
        const recurrentTasks = store.recurrentTasks;

        expect(recurrentTasks).toHaveLength(1);
        expect(recurrentTasks[0].id).toBe(2);
        expect(recurrentTasks[0].isRecurrent).toBe(true);
      });
    });
  });

  describe('Actions', () => {
    describe('setSelectedColocationId', () => {
      it('should set the selected colocation ID', () => {
        store.setSelectedColocationId(42);
        expect(store.selectedColocationId).toBe(42);
      });
    });

    describe('fetchTasks', () => {
      it('should fetch tasks if a colocation is selected', async () => {
        store.selectedColocationId = 1;
        (colocationTaskGateway.get as Mock).mockResolvedValue(mockTasks);

        await store.fetchTasks();

        expect(colocationTaskGateway.get).toHaveBeenCalledWith(1);
        expect(store.tasks).toEqual(mockTasks);
      });

      it('should not fetch tasks if no colocation is selected', async () => {
        store.selectedColocationId = null;

        await store.fetchTasks();

        expect(colocationTaskGateway.get).not.toHaveBeenCalled();
        expect(store.tasks).toEqual([]);
      });
    });

    describe('updateTaskStatus', () => {
      beforeEach(() => {
        store.selectedColocationId = 1;
        store.tasks = [...mockTasks];
      });

      it('should update a task status', async () => {
        (colocationTaskGateway.updateStatus as Mock).mockResolvedValue(undefined);

        await store.updateTaskStatus(1, ColocationTaskStatusEnum.DONE);

        expect(colocationTaskGateway.updateStatus).toHaveBeenCalledWith(
          1,
          1,
          ColocationTaskStatusEnum.DONE
        );

        const updatedTask = store.tasks.find((t) => t.id === 1);
        expect(updatedTask?.status).toBe(ColocationTaskStatusEnum.DONE);
      });

      it('should do nothing if no colocation is selected', async () => {
        store.selectedColocationId = null;

        await store.updateTaskStatus(1, ColocationTaskStatusEnum.DONE);

        expect(colocationTaskGateway.updateStatus).not.toHaveBeenCalled();
      });
    });

    describe('updateTask', () => {
      const updateTaskDto: UpdateColocationTaskDto = {
        title: 'Updated title',
        description: 'Updated description',
        assignToId: 2,
        dueDate: new Date('2024-01-25'),
      };

      beforeEach(() => {
        store.selectedColocationId = 1;
        store.tasks = [...mockTasks];
      });

      it('should update an existing task', async () => {
        (colocationTaskGateway.update as Mock).mockResolvedValue(undefined);

        await store.updateTask(1, updateTaskDto);

        expect(colocationTaskGateway.update).toHaveBeenCalledWith(1, 1, updateTaskDto);

        const updatedTask = store.tasks.find((t) => t.id === 1);
        expect(updatedTask?.title).toBe('Updated title');
        expect(updatedTask?.description).toBe('Updated description');
        expect(updatedTask?.assignedToId).toBe(2);
        expect(updatedTask?.dueDate).toBe('Thu Jan 25 2024');
      });

      it('should do nothing if the task does not exist', async () => {
        (colocationTaskGateway.update as Mock).mockResolvedValue(undefined);

        await store.updateTask(999, updateTaskDto);

        expect(colocationTaskGateway.update).toHaveBeenCalledWith(1, 999, updateTaskDto);
        expect(store.tasks).toEqual(mockTasks);
      });

      it('should do nothing if no colocation is selected', async () => {
        store.selectedColocationId = null;

        await store.updateTask(1, updateTaskDto);

        expect(colocationTaskGateway.update).not.toHaveBeenCalled();
      });
    });

    describe('deleteTask', () => {
      beforeEach(() => {
        store.selectedColocationId = 1;
        store.tasks = [...mockTasks];
      });

      it('should delete a task', async () => {
        (colocationTaskGateway.delete as Mock).mockResolvedValue(undefined);

        await store.deleteTask(1);

        expect(colocationTaskGateway.delete).toHaveBeenCalledWith(1, 1);
        expect(store.tasks.find((t) => t.id === 1)).toBeUndefined();
        expect(store.tasks).toHaveLength(2);
      });

      it('should do nothing if no colocation is selected', async () => {
        store.selectedColocationId = null;
        const initialTasksLength = store.tasks.length;

        await store.deleteTask(1);

        expect(colocationTaskGateway.delete).not.toHaveBeenCalled();
        expect(store.tasks).toHaveLength(initialTasksLength);
      });
    });

    describe('changeTaskUserPreference', () => {
      beforeEach(() => {
        store.selectedColocationId = 1;
      });

      it('should change user preferences for a task', async () => {
        const mockPreference = { userId: 1, taskId: 1, isOptedIn: true };
        (userTaskPreferenceGateway.changeUserTaskPreferencesUseCase as Mock).mockResolvedValue(
          mockPreference
        );

        await store.changeTaskUserPreference(1, 1, true);

        expect(userTaskPreferenceGateway.changeUserTaskPreferencesUseCase).toHaveBeenCalledWith(
          1,
          1,
          1,
          true
        );
      });

      it('should do nothing if no colocation is selected', async () => {
        store.selectedColocationId = null;

        await store.changeTaskUserPreference(1, 1, true);

        expect(userTaskPreferenceGateway.changeUserTaskPreferencesUseCase).not.toHaveBeenCalled();
      });
    });
  });
});
