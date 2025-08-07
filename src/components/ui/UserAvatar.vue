<script setup lang="ts">
  import type { UserDto } from '../../features/profile/dtos/user.dto.ts';
  import { AvatarSizeEnum } from '../../enums/avatar-size.enum.ts';

  defineProps<{
    user: UserDto;
    size?: AvatarSizeEnum;
  }>();

  const getSizeClass = (size?: AvatarSizeEnum) => {
    switch (size) {
      case AvatarSizeEnum.XS:
        return 'w-6 h-6';
      case AvatarSizeEnum.SM:
        return 'w-8 h-8';
      case AvatarSizeEnum.MD:
        return 'w-12 h-12';
      case AvatarSizeEnum.LG:
        return 'w-16 h-16';
      case AvatarSizeEnum.XL:
        return 'w-20 h-20';
      default:
        return 'w-12 h-12';
    }
  };
</script>

<template>
  <div class="avatar">
    <div class="rounded-full" :class="getSizeClass(size)">
      <img :src="user.avatar" alt="Avatar de l'utilisateur" />
    </div>
  </div>
</template>

<style scoped></style>
