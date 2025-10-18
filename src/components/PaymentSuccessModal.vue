<template>
  <!-- Background abu lembut -->
  <div
    class="fixed inset-0 bg-[#f3f6fb] flex items-center justify-center z-50 transition-all duration-300"
  >
    <!-- Card putih -->
    <div
      class="bg-white rounded-2xl shadow-lg w-[90%] max-w-sm text-center p-8 animate-fadeIn"
    >
      <!-- Icon centang -->
      <div class="flex justify-center mb-5">
        <div
          class="w-24 h-24 bg-[#16a34a]/10 rounded-full flex items-center justify-center"
        >
          <div
            class="w-20 h-20 bg-[#16a34a] rounded-full flex items-center justify-center shadow-inner"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-10 w-10 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="3"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>
      </div>

      <!-- Teks sukses -->
      <h2 class="text-green-600 font-semibold text-lg mb-1">
        Pembayaran Sukses
      </h2>

      <!-- Total -->
      <p class="text-gray-500 text-sm">Total</p>
      <p class="text-xl font-bold mt-1 mb-2">
        {{ formattedPrice }}
      </p>

      <!-- Tanggal -->
      <p class="text-gray-400 text-sm mb-8">{{ formattedDate }}</p>

      <!-- Tombol kembali -->
      <button
        @click="$emit('close')"
        class="bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 px-6 flex items-center justify-center gap-2 w-full transition-all"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Kembali
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  totalPrice: {
    type: Number,
    required: true,
  },
});

// Format harga 
const formattedPrice = computed(() => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(props.totalPrice);
});

// Format tanggal hari ini
const formattedDate = computed(() => {
  const date = new Date();
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
});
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
.animate-fadeIn {
  animation: fadeIn 0.4s ease-out;
}
</style>
