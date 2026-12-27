<template>
  <div class="flex flex-col gap-1.5 py-1">
    <div class="flex justify-between">
      <p class="font-semibold">Position Name</p>
      <div class="flex gap-1">
        <EventDialogUpdatePosition>
          <template #trigger="{ openDialog }">
            <button class="btn p-0 size-6 rounded-full" @click="openDialog">
              <span class="icon-[tabler--edit]"></span>
            </button>
          </template>
        </EventDialogUpdatePosition>
        <button class="btn text danger p-0 size-6 rounded-full">
          <span class="icon-[tabler--trash]"></span>
        </button>
      </div>
    </div>
    <div class="flex flex-wrap gap-3">
      <CrewCard />
      <button class="btn aspect-square h-full p-0 secondary outlined border-2 border-dashed">
        <span class="icon-[tabler--user-plus]"></span>
      </button>
    </div>
  </div>
</template>
