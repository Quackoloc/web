<script setup lang="ts">
  import type { UserDto } from '../../profile/dtos/user.dto.ts';
  import { AvatarSizeEnum } from '../../../enums/avatar-size.enum.ts';
  import UserAvatar from '../../../components/ui/UserAvatar.vue';

  const assignedTo = defineModel<UserDto>('assignedTo', {
    required: true,
  });

  const props = defineProps<{
    editable?: boolean;
    editMode?: boolean;
    members?: UserDto[];
  }>();
</script>

<template>
  <UserAvatar v-if="!props.editMode" :user="assignedTo" :size="AvatarSizeEnum.SM" />
  <select v-if="props.editMode" class="select validator" v-model="assignedTo">
    <option v-for="member in members" :value="member" v-bind:key="member.id">
      {{ `${member.firstname} ${member.lastname}` }}
    </option>
  </select>
</template>

<style scoped></style>
