<template>
  <div class="flex flex-col md:flex-row md:items-center gap-4 mb-6">
    <!-- Input Search -->
    <div class="relative w-1/4 md:w-1/5">
      <input 
        v-model="searchQuery" 
        type="text" 
        placeholder="Cari nama produk..." 
        class="w-full border border-gray-300 rounded-lg py-2 px-4"
      />
    </div>

    <!-- Kategori Scroll -->
    <div class="flex space-x-2 overflow-x-auto scrollbar-hide">
      <!-- Tombol kategori -->
      <button 
        v-for="cat in categories" 
        :key="cat.id" 
        @click="handleCategoryClick(cat)"
        :class="[
          'px-4 py-2 rounded-xl flex-shrink-0 transition',
          editMode
            ? 'bg-gray-300 text-gray-700 hover:bg-gray-400'
            : cat.name === selectedCategory
              ? 'bg-blue-600 text-white'
              : 'bg-blue-100 text-blue-800 hover:bg-gray-300'
        ]"
      >
        {{ cat.name }}
      </button>

      <!-- Tombol Edit Mode -->
      <button
        @click="toggleEditMode"
        class="bg-gray-200 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-xl flex-shrink-0"
      >
        {{ editMode ? 'Batal' : 'Edit' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  categories: Array,
  selectedCategory: String,
});
const emit = defineEmits([
  "select-category",
  "search",
  "edit-category",
  "delete-category"
]);

const searchQuery = ref("");
const editMode = ref(false);

watch(searchQuery, (val) => {
  emit("search", val);
});

const toggleEditMode = () => {
  editMode.value = !editMode.value;
};

// Klik kategori
const handleCategoryClick = (cat) => {
  if (editMode.value) {
    if (cat.name === "Semua") {
      alert("Kategori 'Semua' tidak dapat diedit atau dihapus.");
      return;
    }
    const action = emit("edit-category", cat);
    editMode.value = false;
  } else {
    emit("select-category", cat.name);
  }
};

</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
