<script setup lang="ts">
  import { useColocationStore } from '../../colocations/stores/colocation.store.ts';
  import { computed } from 'vue';
  import UserAvatar from '../../../components/ui/UserAvatar.vue';
  import { AvatarSizeEnum } from '../../../enums/avatar-size.enum.ts';

  const colocationStore = useColocationStore();

  const members = computed(() => {
    if (!colocationStore.selectedColocation?.members) return [];

    return colocationStore.selectedColocation.members.map((member, index) => ({
      id: member.id,
      position: index + 1,
      fullName: `${member.firstname} ${member.lastname}`,
      //todo: rajouter le joined at dans le user ?
      avatar: member.avatar,
      joinDate: 'Date inconnue',
      email: member.email,
    }));
  });
</script>

<template>
  <div class="p-3">
    <div class="overflow-x-auto">
      <table class="table w-full">
        <!-- En-tête du tableau -->
        <thead>
          <tr>
            <th></th>
            <th>Membre</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          <!-- Lignes des membres -->
          <tr v-for="member in members" :key="member.id">
            <th>
              <UserAvatar
                :user="colocationStore.selectedColocation?.members.find((m) => m.id === member.id)!"
                :size="AvatarSizeEnum.SM"
              />
            </th>
            <td>
              <div>
                <span>{{ member.fullName }}</span>
              </div>
            </td>
            <td>{{ member.email }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
  .table th:first-child {
    width: 1%;
    white-space: nowrap;
  }
</style>
