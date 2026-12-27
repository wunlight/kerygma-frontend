<script setup lang="ts">
definePageMeta({
  layout: "main",
});

type EventFilter = "upcoming" | "past" | "draft";

const activeFilter = ref<EventFilter>("upcoming");
</script>

<template>
  <div class="relative flex flex-col min-h-0 h-full bg-slate-100">
    <div class="flex gap-1.5 px-4.5 py-3">
      <button
        class="btn"
        :class="activeFilter === 'upcoming' ? 'info' : 'secondary'"
        @click="activeFilter = 'upcoming'"
      >
        <span>Upcoming</span>
      </button>
      <button
        class="btn"
        :class="activeFilter === 'past' ? 'info' : 'secondary'"
        @click="activeFilter = 'past'"
      >
        <span>Past</span>
      </button>
      <button
        class="btn"
        :class="activeFilter === 'draft' ? 'info' : 'secondary'"
        @click="activeFilter = 'draft'"
      >
        <span>Draft</span>
      </button>
    </div>

    <div class="flex flex-col gap-3 px-4.5 py-3 h-full overflow-y-auto">
      <div class="relative my-3">
        <hr />
        <div class="absolute left-3 top-1/2 -translate-y-1/2">
          <p class="px-1.5 text-slate-500 bg-slate-100">Later</p>
        </div>
      </div>
      <EventCard />

      <div class="relative my-3">
        <hr />
        <div class="absolute left-3 top-1/2 -translate-y-1/2">
          <p class="px-1.5 text-slate-500 bg-slate-100">This Week</p>
        </div>
      </div>
      <EventCard />

      <div class="relative my-3">
        <hr />
        <div class="absolute left-3 top-1/2 -translate-y-1/2">
          <p class="px-1.5 text-slate-500 bg-slate-100">Next Week</p>
        </div>
      </div>
      <EventCard />
    </div>

    <div class="absolute right-4 bottom-4">
      <EventDialogCreate>
        <template #trigger="{ openDialog }">
          <button class="btn large info size-14 p-0 rounded-full" @click="openDialog">
            <span class="icon-[tabler--plus] text-3xl"></span>
          </button>
        </template>
      </EventDialogCreate>
    </div>
  </div>
</template>
