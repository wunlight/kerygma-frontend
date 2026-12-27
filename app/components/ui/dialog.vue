<script setup lang="ts">
const show = defineModel({ default: false });
</script>

<template>
  <Teleport v-if="show" to="body">
    <div class="fixed inset-0 z-9998 flex flex-col h-dvh bg-slate-950/20">
      <slot></slot>
    </div>
  </Teleport>
</template>
