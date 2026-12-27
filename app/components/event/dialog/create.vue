<script setup lang="ts">
const showDialog = ref(false);

const open = () => {
  showDialog.value = true;
};

const close = () => {
  showDialog.value = false;
};
</script>

<template>
  <slot name="trigger" :open-dialog="open"></slot>

  <UiDialog v-model="showDialog">
    <div class="flex flex-col justify-end mx-auto w-full max-w-lg h-full">
      <div class="flex flex-col gap-2 px-4.5 py-3 max-h-[90svh] bg-white rounded-t-xl">
        <div class="flex items-center justify-between">
          <p class="font-semibold text-xl">Add New Event</p>
          <button class="btn size-9 p-0 rounded-full" @click="close">
            <span class="icon-[tabler--x]"></span>
          </button>
        </div>
        <hr />

        <div class="flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col gap-3 py-3">
          <div class="form-section">
            <div class="flex justify-between">
              <label for="title" class="form-label">Title</label>
              <label for="event-date" class="form-label">EEE, d MMM yyyy - HH:mm</label>
            </div>
            <div class="flex items-center gap-1.5">
              <input
                type="text"
                placeholder="e.g. Ibadah Minggu"
                id="title"
                class="textfield w-full"
              />
              <button class="relative shrink-0 btn p-0 size-10.5 secondary">
                <span class="icon-[tabler--calendar] pointer-events-none"></span>
                <input type="datetime-local" class="absolute inset-0 opacity-0" />
              </button>
            </div>
          </div>
          <div class="form-section">
            <label for="description" class="form-label">Description</label>
            <textarea
              cols="32"
              rows="5"
              placeholder="Describe about the event here..."
              id="description"
              class="textfield"
            />
          </div>
          <div class="form-section">
            <label for="location" class="form-label">Location</label>
            <input
              type="text"
              placeholder="e.g. Gepekris Kelapa Kampit"
              id="location"
              class="textfield"
            />
          </div>
          <div class="flex">
            <button class="btn secondary">Need RSVP?</button>
          </div>
        </div>

        <hr />
        <div class="flex justify-end gap-1.5" @click="close">
          <button class="btn secondary">
            <span>Cancel</span>
          </button>
          <button class="btn info">
            <span>Save Draft</span>
          </button>
        </div>
      </div>
    </div>
  </UiDialog>
</template>
x
