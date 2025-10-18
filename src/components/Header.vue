<template>
  <div class="flex justify-between items-center mb-6 flex-wrap gap-3">
    <h1 class="text-2xl font-bold text-blue-700">MASPOS</h1>

    <div class="flex items-center flex-wrap gap-3">
      <!-- Tombol Tambah -->
      <button
        @click="$emit('add-category')"
        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
      >
        + Tambah Kategori
      </button>
      <button
        @click="$emit('add-product')"
        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
      >
        + Tambah Produk
      </button>

      <!-- Tombol Keranjang -->
      <button
        @click="$emit('toggle-cart')"
        class="flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-xl shadow-sm relative transition-all duration-300"
        :class="{'animate-bounce-once': cartShake}"
      >
        <div class="relative flex items-center justify-center bg-blue-600 text-white p-2 rounded-md">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.293 1.293A1 1 0 007 16h10a1 1 0 00.707-1.707L17 13M9 21a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2z"
            />
          </svg>
          <span
            v-if="cartCount > 0"
            class="absolute -top-1 -right-1 bg-green-500 text-white text-[10px] font-bold px-[6px] py-[2px] rounded-full border-2 border-white"
          >
            {{ cartCount }}
          </span>
        </div>

        <transition name="fade">
          <div
            v-if="cartCount > 0"
            class="flex flex-col text-left ml-3"
          >
            <span class="text-sm text-gray-500 font-medium leading-tight">Total Tagihan</span>
            <span class="text-blue-700 font-bold text-base leading-tight">
              Rp {{ totalPrice.toLocaleString() }}
            </span>
          </div>
        </transition>
      </button>

      <div class="h-[50px] w-[1.5px] bg-gray-300"></div>

      <!-- Profil -->
      <div class="relative">
        <button
          @click="toggleDropdown"
          class="flex items-center space-x-2 px-3 py-2 hover:bg-gray-100 rounded-lg"
        >
          <img :src="avatarUrl" alt="User" class="w-10 h-10 rounded-full object-cover" />
          <span class="font-medium">{{ profileName }}</span>
          
        </button>

        <!-- Dropdown -->
        <transition name="fade">
          <div
            v-if="showDropdown"
            class="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg overflow-hidden z-10"
          >
            <div class="link" @click="authStore.logout()">Logout</div>
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useAuthStore } from "@/stores/auth.store.js";

defineProps({
  profileName: String,
  avatarUrl: String,
  cartCount: Number,
  totalPrice: Number,
  cartShake: Boolean,
});
defineEmits(["add-category", "add-product", "toggle-cart", "logout"]);

const authStore = useAuthStore();
const showDropdown = ref(false);

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value;
};

// Tutup dropdown saat klik di luar
const handleClickOutside = (e) => {
  if (!e.target.closest(".relative")) {
    showDropdown.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});
onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<style scoped>
@keyframes bounce-once {
  0%, 100% {
    transform: translateY(0);
  }
  25% {
    transform: translateY(-6px);
  }
  50% {
    transform: translateY(4px);
  }
  75% {
    transform: translateY(-2px);
  }
}
.animate-bounce-once {
  animation: bounce-once 0.6s ease;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}
</style>
