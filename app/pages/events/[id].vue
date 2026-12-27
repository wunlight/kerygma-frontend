<script setup lang="ts">
const router = useRouter();
</script>

<template>
  <div class="flex flex-col h-svh bg-slate-100">
    <div class="flex items-center gap-3 px-4.5 py-3 bg-white">
      <button class="btn shrink-0 p-0 size-10 rounded-full" @click="router.back">
        <span class="icon-[tabler--arrow-left] text-xl"></span>
      </button>
      <p class="font-semibold text-xl">Event Details</p>
      <EventDialogUpdate>
        <template #trigger="{ openDialog }">
          <button class="btn ml-auto p-0 size-10 rounded-full" @click="openDialog">
            <span class="icon-[tabler--edit] text-2xl"></span>
          </button>
        </template>
      </EventDialogUpdate>
    </div>

    <div class="flex flex-col gap-4.5 px-4.5 py-6 h-full overflow-y-auto">
      <div class="flex gap-3 w-full">
        <div class="flex flex-col w-full overflow-hidden">
          <p class="font-semibold text-xl truncate">Ibadah Malam Natal</p>
          <p class="flex items-center gap-1 text-slate-500">
            <span class="shrink-0 icon-[tabler--clock]"></span>
            <span class="truncate">19:00</span>
          </p>
          <p class="flex items-center gap-1 text-slate-500">
            <span class="shrink-0 icon-[tabler--map-pin]"></span>
            <span class="truncate">Gepekris Kelapa Kampit</span>
          </p>
        </div>
        <div
          class="flex flex-col justify-center px-4.5 h-full text-center text-white bg-slate-800 rounded-lg"
        >
          <p class="font-medium uppercase">Dec</p>
          <p class="font-medium text-2xl">24</p>
        </div>
      </div>

      <div class="flex flex-col gap-2 p-3 bg-white rounded-xl">
        <p class="font-semibold text-lg">Your Mission: Position Name</p>
      </div>

      <div class="flex flex-col gap-2 p-3 bg-white rounded-xl">
        <p class="font-semibold text-lg">About Event</p>
        <hr />
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat similique fuga rerum,
          asperiores a molestias possimus eum nesciunt necessitatibus. Perspiciatis quisquam quia
          eveniet ab magni nemo nesciunt corporis nihil facere.
        </p>
      </div>

      <div class="flex flex-col gap-2 p-3 bg-white rounded-xl">
        <div class="flex items-center justify-between">
          <p class="font-semibold text-lg">Event Crew</p>
          <EventDialogCreatePosition>
            <template #trigger="{ openDialog }">
              <button class="btn size-7 p-0 rounded-full" @click="openDialog">
                <span class="icon-[tabler--plus]"></span>
              </button>
            </template>
          </EventDialogCreatePosition>
        </div>
        <hr />
        <CrewPositionGroup />
      </div>
    </div>

    <div class="flex gap-3 px-4.5 py-3 bg-white rounded-t-xl shadow-[0_0_24px_0_rgba(0,0,0,0.2)]">
      <button class="btn secondary large flex-1">
        <span>No. I can't attend</span>
      </button>
      <button class="btn info large flex-1">
        <span>Yes. I'll attend</span>
      </button>
    </div>
  </div>
</template>
