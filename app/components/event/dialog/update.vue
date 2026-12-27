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
          <p class="font-semibold text-xl">Edit Event</p>
          <button class="btn size-9 p-0 rounded-full" @click="close">
            <span class="icon-[tabler--x]"></span>
          </button>
        </div>
        <hr />

        <EventForm />

        <hr />
        <div class="flex justify-end gap-1.5" @click="close">
          <button class="btn secondary">
            <span>Cancel</span>
          </button>
          <button class="btn info">
            <span>Save Draft</span>
          </button>
          <button class="btn info outlined">
            <span>Save & Publish</span>
          </button>
        </div>
      </div>
    </div>
  </UiDialog>
</template>
