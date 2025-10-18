<template>
  <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
    <div class="bg-white rounded-2xl p-6 max-w-sm w-full text-center shadow-xl">
      <!-- Icon -->
      <div class="flex justify-left mb-3">
        <div class="bg-red-100 rounded-full p-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-8 w-8 text-red-500"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-4.5l-1-1z"
            />
          </svg>
        </div>
      </div>

      <!-- Title & Text -->
      <h2 class="text-left text-lg font-semibold mb-1 text-gray-800">Hapus Produk</h2>
      <p class="text-left text-gray-600 mb-6">
        Apakah Anda yakin ingin menghapus produk ini?
      </p>

      <!-- Buttons -->
      <div class="flex gap-3 justify-center border-t pt-4">
        <button
          @click="$emit('cancel')"
          class="border w-1/2 border-red-500 text-red-500 px-6 py-2 rounded-lg hover:bg-red-50 font-medium transition"
        >
          Batal
        </button>
        <button
          @click="$emit('confirm')"
          class="bg-red-500 w-1/2 text-white px-6 py-2 rounded-lg hover:bg-red-600 font-medium transition"
        >
          Hapus
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineEmits(['confirm', 'cancel']);
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.bg-white {
  animation: fadeIn 0.25s ease-out;
}
</style>

