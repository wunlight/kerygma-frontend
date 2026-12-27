<template>
  <div
    class="flex bg-white active:scale-95 transition-all duration-200 cursor-pointer"
    @click="navigateTo('/events/abc')"
  >
    <div
      class="flex flex-col justify-center px-4.5 h-full text-center text-white bg-slate-800 rounded-l-lg"
    >
      <p class="font-medium uppercase">Dec</p>
      <p class="font-medium text-2xl">24</p>
    </div>
    <div
      class="flex flex-col px-4.5 py-3 w-full border border-slate-300 rounded-r-lg overflow-hidden"
    >
      <p class="font-semibold text-lg">Ibadah Malam Natal</p>
      <p class="flex items-center gap-1 text-slate-500">
        <span class="shrink-0 icon-[tabler--clock]"></span>
        <span class="truncate">19:00</span>
      </p>
      <p class="flex items-center gap-1 text-slate-500">
        <span class="shrink-0 icon-[tabler--map-pin]"></span>
        <span class="truncate">Gepekris Kelapa Kampit</span>
      </p>
    </div>
  </div>
</template>
