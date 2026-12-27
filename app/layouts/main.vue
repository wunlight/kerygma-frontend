<template>
  <div class="flex flex-col h-svh">
    <slot></slot>

    <div
      class="relative z-50 shrink-0 flex justify-center gap-3 p-3 border-t border-slate-300 bg-white shadow-[0_0_24px_0_rgba(0,0,0,0.2)]"
    >
      <NuxtLink to="/" v-slot="{ isActive }">
        <button class="btn small text flex-col gap-0.5" :class="{ info: isActive }">
          <span class="icon-[tabler--home] text-xl"></span>
          <span class="text-xs">Home</span>
        </button>
      </NuxtLink>
      <NuxtLink to="/events" v-slot="{ isActive }">
        <button class="btn small text flex-col gap-0.5" :class="{ info: isActive }">
          <span class="icon-[tabler--calendar] text-xl"></span>
          <span class="text-xs">Events</span>
        </button>
      </NuxtLink>
    </div>
  </div>
</template>
