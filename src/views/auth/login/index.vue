<template>
  <div class="min-h-screen flex flex-col lg:flex-row">
  <!-- Kolom kiri: slider gambar -->
  <div
  class="hidden lg:flex w-full lg:w-1/2 bg-gradient-to-b from-blue-600 to-blue-800 text-white justify-start items-center rounded-r-3xl relative overflow-hidden m-6 rounded-xl"
>
  <!-- Slider -->
    <div class="flex flex-col items-center justify-center space-y-4">
      <!-- Gambar -->
      <div class="w-full">
        <img
          :src="images[currentImage]"
          alt="Slider"
          class="rounded-r-3xl shadow-xl w-full h-[500px] object-contain transition-all duration-700 bg-white mx-auto"
        />
      </div>

      <!-- Teks -->
      <div class="w-full flex items-center justify-center text-center h-full">
          <p class="text-lg leading-relaxed">
          Desain yang user-friendly membuat navigasi cepat dan mudah, bahkan bagi pemula.
        </p>
      </div>
      <!-- Dots indikator -->
      <div class="flex justify-center mt-8 space-x-2">
        <span
          v-for="(img, index) in images"
          :key="index"
          @click="goToImage(index)"
          class="w-3 h-3 rounded-full cursor-pointer"
          :class="currentImage === index ? 'bg-white' : 'bg-white/50'"
        ></span>
      </div>
    </div>
    </div>

    <!-- Kolom kanan: form login -->
    <div class="w-full lg:w-1/2 flex justify-center items-center bg-white p-8 relative">
      <div class="max-w-md w-full">
        <h1 class="text-3xl font-bold text-blue-600 m-5 mr-7 mb-2 absolute top-4 right-4">
          MASPOS
        </h1>
        <h1 class="text-2xl text-black-600 font-bold text-start">
          Selamat Datang di MASPOS
        </h1>
        <p class="text-xl text-black-600 mb-8 text-start">
          Masuk untuk mengelola bisnis Anda dengan mudah dan efisien. MASPOS menghindarkan <br/> 
          solusi point-of-sale terbaik untuk kemudahan operasional <br/>
          sehari-hari
        </p>


        <form @submit.prevent="login" class="space-y-4">
          <!-- Username -->
          <div>
            <label for="email" class="block text-gray-700 mb-1">Username</label>
            <input
              v-model="formData.email"
              type="text"
              id="email"
              placeholder="Masukkan username"
              class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-gray-700 mb-1">Password</label>
            <div class="relative">
              <input
                v-model="formData.password"
                :type="showPassword ? 'text' : 'password'"
                id="password"
                placeholder="Masukkan password"
                class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500"
              >
                <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a10.05 10.05 0 012.212-3.592M6.219 6.219A9.973 9.973 0 0112 5c4.477 0 8.268 2.943 9.542 7a9.963 9.963 0 01-4.085 5.327M15 12a3 3 0 00-3-3" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3l18 18" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Tombol Login -->
          <button
            type="submit"
            class="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
          >
            Masuk
          </button>
        </form>

        <!-- Error -->
        <div v-if="authStore.authError" class="mt-4 text-center text-red-600 text-sm">
          {{ authStore.authError }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useAuthStore } from "@/stores/auth.store.js";

const authStore = useAuthStore();

const formData = ref({
  email: "",
  password: "",
});
const showPassword = ref(false);

// Slider logic
const images = [
  new URL('@/assets/image1.png', import.meta.url).href,
  new URL('@/assets/image1.png', import.meta.url).href,
  new URL('@/assets/image1.png', import.meta.url).href
];

const currentImage = ref(0);
let intervalId;

const startSlider = () => {
  intervalId = setInterval(() => {
    currentImage.value = (currentImage.value + 1) % images.length;
  }, 3000);
};


const goToImage = (index) => {
  currentImage.value = index;
};

onMounted(() => {
  startSlider();
});

onBeforeUnmount(() => {
  clearInterval(intervalId);
});

const login = () => {
  authStore.login(formData.value);
};
</script>

<style scoped>
/* Responsif kecil */
@media (max-width: 1024px) {
  .rounded-r-3xl {
    border-radius: 0;
  }
}
</style>
