<script setup lang="ts">
import { format } from "date-fns";

definePageMeta({
  alias: ["/"],
  layout: "main",
});
</script>

<template>
  <div class="flex flex-col h-full bg-slate-100">
    <div class="flex items-center justify-between px-4.5 py-6">
      <div class="flex flex-col gap-0.5 w-full max-w-48 overflow-hidden">
        <p class="font-semibold text-lg truncate">Hi, John Doe</p>
        <p class="text-sm text-slate-500 truncate">{{ format(new Date(), "EEE, d MMM yyyy") }}</p>
      </div>
      <div class="shrink-0 grid place-content-center size-12 bg-slate-200 rounded-full">
        <span class="icon-[tabler--user] text-lg"></span>
      </div>
    </div>

    <div class="flex-1 min-h-0 overflow-y-auto no-scrollbar">
      <div class="sticky top-0 z-0 flex flex-col gap-4.5">
        <div class="flex items-center justify-between px-4.5">
          <p class="font-bold text-xl">Serving Schedule</p>
          <button class="btn link secondary">
            <span>See All</span>
            <span class="icon-[tabler--arrow-narrow-right] text-lg"></span>
          </button>
        </div>

        <div class="shrink-0 flex gap-3 px-4.5 overflow-x-auto no-scrollbar">
          <ServingCard />
        </div>
      </div>

      <div class="relative z-10 flex flex-col gap-3 mt-6 pt-3 h-full bg-white rounded-t-xl">
        <div class="flex pointer-fine:hidden justify-center">
          <div class="w-20 h-2 bg-slate-300 rounded-full"></div>
        </div>
        <div class="flex items-center justify-between px-4.5">
          <p class="font-bold text-xl">Upcoming Events</p>
          <NuxtLink to="/events">
            <button class="btn link secondary">
              <span>See All</span>
              <span class="icon-[tabler--arrow-narrow-right] text-lg"></span>
            </button>
          </NuxtLink>
        </div>
        <div class="flex flex-col gap-3 px-4.5 h-full overflow-y-auto no-scrollbar">
          <EventCard />
        </div>
      </div>
    </div>
  </div>
</template>
