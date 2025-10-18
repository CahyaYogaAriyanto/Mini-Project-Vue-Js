<template>
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div class="bg-white rounded-xl shadow-lg p-6 w-80">
      <h2 class="text-lg font-semibold mb-4 text-center mb-7S">Tambah Kategori</h2>
      <label>Kategori</label>
      <input
        v-model="categoryName"
        type="text"
        placeholder="Nama kategori..."
        class="w-full border border-gray-300 rounded-lg py-2 px-3 focus:ring-2 focus:ring-blue-500 focus:outline-none mb-7"
      />
      <p v-if="error" class="text-red-600 text-sm mb-4">{{ error }}</p>

      <div class="flex justify-between space-x-2">
        <button
          @click="emit('close')"
          class="px-4 py-2 bg-gray-200 w-1/2 rounded-lg hover:bg-gray-300"
        >
          Batal
        </button>
        <button
          @click="saveCategory"
          class="px-4 py-2 bg-blue-600 w-1/2 text-white rounded-lg hover:bg-blue-700"
        >
          Tambah
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const emit = defineEmits(["close", "save"]);
const props = defineProps({
  existingCategories: {
    type: Array,
    default: () => [],
  },
});

const categoryName = ref("");
const error = ref("");

// Reset error saat user mengetik
watch(categoryName, () => {
  error.value = "";
});

const saveCategory = () => {
  const name = categoryName.value.trim();

  if (!name) {
    error.value = "Nama kategori wajib diisi!";
    return;
  }

  // Cek duplikat dari daftar kategori parent
  if (props.existingCategories.some(c => c.name.toLowerCase() === name.toLowerCase())) {
    error.value = "Kategori sudah ada!";
    return;
  }

  emit("save", name);
  categoryName.value = "";
};
</script>
