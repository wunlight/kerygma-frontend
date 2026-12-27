<template>
  <div class="flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col gap-3 py-3">
    <div class="form-section">
      <div class="flex justify-between">
        <label for="title" class="form-label">Title</label>
        <label for="event-date" class="form-label">EEE, d MMM yyyy - HH:mm</label>
      </div>
      <div class="flex items-center gap-1.5">
        <input type="text" placeholder="e.g. Ibadah Minggu" id="title" class="textfield w-full" />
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
</template>
