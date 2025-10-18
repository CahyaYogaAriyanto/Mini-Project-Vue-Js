<template>
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div class="bg-white rounded-xl shadow-xl w-full max-w-md">
      <!-- Header -->
      <div class="px-6 pt-6">
        <h2 class="text-lg font-semibold text-gray-800 text-center">
          Tambah Produk
        </h2>
      </div>

      <div class="px-6 pb-6 pt-4">
        <!-- Upload Box -->
        <div
          @click="fileInput.click()"
          class="border-2 border-dashed border-gray-300 rounded-lg py-8 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition mb-6"
        >
          <div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <p class="text-gray-600 text-sm">
            Seret & Lepaskan atau
            <span class="text-blue-600 font-medium">Pilih File</span> untuk unggah
          </p>
          <p class="text-gray-400 text-xs mt-1">Format yang didukung: .jpg, .png</p>
          <input
            type="file"
            ref="fileInput"
            class="hidden"
            @change="onFileChange"
          />
        </div>

        <!-- Input Produk -->
        <div class="space-y-4">
          <div>
            <label class="text-sm text-gray-600">Produk</label>
            <input
              v-model="product.name"
              type="text"
              placeholder="Produk"
              class="w-full border border-gray-300 rounded-lg py-2 px-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label class="text-sm text-gray-600">Harga</label>
            <input
              v-model.number="product.price"
              type="number"
              placeholder="Harga"
              class="w-full border border-gray-300 rounded-lg py-2 px-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label class="text-sm text-gray-600">Pilih Kategori</label>
            <select
              v-model="product.category_id"
              class="w-full border border-gray-300 rounded-lg py-2 px-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option disabled value="">Pilih kategori</option>
              <option
                v-for="cat in categories"
                :key="cat.id"
                :value="cat.id"
              >
                {{ cat.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- Aksi -->
        <div class="flex justify-between gap-3 border-t pt-4 mt-6">
          <button
            @click="$emit('close')"
            class="px-5 py-2 w-1/2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium"
          >
            Batal
          </button>
          <button
            @click="saveProduct"
            class="px-5 py-2 w-1/2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium shadow-sm"
          >
            Tambah
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({ categories: Array })
const emit = defineEmits(['close','save'])

const product = ref({
  name: '',
  price: '',
  category_id: '',
  picture: null
})

const fileInput = ref(null)

const onFileChange = (e) => {
  product.value.picture = e.target.files[0]
}

const saveProduct = () => {
  if (!product.value.name.trim()) return alert('Nama produk wajib diisi')
  if (!product.value.picture) return alert('Harap pilih gambar')
  emit('save', { ...product.value })
}
</script>
