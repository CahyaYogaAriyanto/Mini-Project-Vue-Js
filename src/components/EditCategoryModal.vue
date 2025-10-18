<template>
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div class="bg-white rounded-xl shadow-lg p-6 w-80">
      <h2 class="text-lg font-semibold mb-4 text-center">Edit Kategori</h2>

      <input
        v-model="editedName"
        type="text"
        placeholder="Nama kategori..."
        class="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />

      <div class="flex justify-between">
        <button
          @click="handleDelete"
          class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Hapus
        </button>

        <div class="flex space-x-2">
          <button
            @click="emit('close')"
            class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Batal
          </button>

          <button
            @click="handleSave"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const emit = defineEmits(["close", "save", "delete"]);
const props = defineProps({
  category: Object
});

const editedName = ref("");

watch(
  () => props.category,
  (newVal) => {
    editedName.value = newVal ? newVal.name : "";
  },
  { immediate: true }
);

const handleSave = () => {
  if (!editedName.value.trim()) {
    alert("Nama kategori tidak boleh kosong!");
    return;
  }
  emit("save", { ...props.category, name: editedName.value.trim() });
};

const handleDelete = () => {
  if (confirm("Yakin ingin menghapus kategori ini?")) {
    emit("delete", props.category);
  }
};
</script>
