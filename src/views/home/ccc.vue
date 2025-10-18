<template>
  <div class="min-h-screen bg-blue-200 ">
    <!-- Header -->
    <div class=" bg-gray-100 rounded-2xl p-7 mb-5">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-blue-700">MASPOS</h1>
      <div class="flex items-center space-x-3">
        <!-- Tombol tambah kategori -->
        <button
          @click="showAddCategory = true"
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
        >
          + Tambah Kategori
        </button>

        <!-- Tombol tambah produk -->
        <button
          @click="showAddProduct = true"
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium "
        >
          + Tambah Produk
        </button>

        <button class="relative bg-blue-100 p-2 rounded-full">
          🛒
          <span
            class="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full"
            >2</span
          >
        </button>
        <div class="h-[50px] w-[1.5px] bg-gray-300"></div>
        <div
          class="flex items-center space-x-2 px-3 py-2 "
        >
          <img
            src="https://i.pravatar.cc/40"
            alt="User"
            class="w-10 h-10 rounded-full"
          />
          <span class="font-medium">{{ profileName }}</span>
        </div>
      </div>
    </div>

    <div class="w-full h-[2px] bg-gray-300 my-5"></div>

    <!-- Search dan Kategori -->
    <div
      class="flex flex-col md:flex-row md:items-center gap-4 mb-6 space-y-4 md:space-y-0"
    >
      <!-- Search -->
      <div class="relative w-full md:w-1/4">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari nama produk..."
          class="w-full border border-gray-300 rounded-lg py-2 px-4 pl-10 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5 text-gray-400 absolute left-3 top-2.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M21 21l-4.35-4.35m1.9-5.4a7.25 7.25 0 11-14.5 0 7.25 7.25 0 0114.5 0z"
          />
        </svg>
      </div>

      <!-- Filter kategori -->
      <div
        class="flex space-x-2 justify-start my-4 overflow-x-auto whitespace-nowrap scrollbar-hide"
      >
        <button
          v-for="category in categories"
          :key="category.id"
          @click="selectedCategory = category.name"
          class="px-4 py-2 rounded-xl font-medium flex-shrink-0"
          :class="selectedCategory === category.name
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          {{ category.name }}
        </button>
      </div>


    </div>
    </div>

    <!-- Grid Produk -->
     <div
      class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
    >
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden transition-transform hover:scale-105"
      >
        <!-- Gambar produk -->
        <div class="relative">
          <img
            :src="product.image"
            alt="Product"
            class="w-full h-40 object-cover"
          />
          <!-- Tombol hapus -->
          <button
            @click="openDeleteModal(product.id)"
            class="absolute bottom-2 right-2 bg-white/80 text-red-600 hover:bg-red-600 hover:text-white rounded-xl p-1 shadow transition"
            title="Hapus produk"
          >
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
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-5 4v10m4-10v10m5-10H4"
              />
            </svg>
          </button>
        </div>

        <!-- Info produk -->
        <div class="p-3 flex flex-col">
          <h3 class="text-gray-800 font-semibold text-sm truncate">
            {{ product.name }}
          </h3>
          <p class="text-green-600 font-bold text-sm mb-2">
            Rp {{ product.price.toLocaleString() }}
          </p>

          <button
            class="mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-lg font-medium transition"
          >
            + Keranjang
          </button>
        </div>
      </div>
    </div>



    <!-- Tambah Kategori -->
    <div
      v-if="showAddCategory"
      class="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-xl shadow-lg p-6 w-80">
        <h2 class="text-lg font-semibold mb-4 text-center">Tambah Kategori</h2>
        <input
          v-model="newCategoryName"
          type="text"
          placeholder="Nama kategori..."
          class="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <div class="flex justify-end space-x-2">
          <button
            @click="showAddCategory = false"
            class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Batal
          </button>
          <button
            @click="handleAddCategory"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>

    <!-- Tambah Produk -->
    <div
      v-if="showAddProduct"
      class="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-xl shadow-lg p-6 w-96">
        <h2 class="text-lg font-semibold mb-4 text-center">Tambah Produk</h2>

        <input
          v-model="newProduct.name"
          type="text"
          placeholder="Nama produk..."
          class="w-full border border-gray-300 rounded-lg py-2 px-3 mb-3"
        />

        <input
          v-model.number="newProduct.price"
          type="number"
          placeholder="Harga produk..."
          class="w-full border border-gray-300 rounded-lg py-2 px-3 mb-3"
        />

        <select
          v-model="newProduct.category_id"
          class="w-full border border-gray-300 rounded-lg py-2 px-3 mb-3"
        >
          <option disabled value="">Pilih Kategori</option>
          <option
            v-for="cat in categories.filter((c) => c.name !== 'Semua')"
            :key="cat.id"
            :value="cat.id"
          >
            {{ cat.name }}
          </option>
        </select>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Gambar Produk</label>
          <input
            type="file"
            accept="image/*"
            @change="onFileChange"
            class="w-full border rounded-lg px-3 py-2 mb-3"
          />
        </div>

        <div class="flex justify-end space-x-2">
          <button
            @click="showAddProduct = false"
            class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Batal
          </button>
          <button
            @click="handleAddProduct"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="showDeleteModal"
      class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
    >
      <div class="bg-white rounded-xl p-6 max-w-sm text-center">
        <div class="flex justify-center mb-3">
          <div class="bg-red-100 p-3 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3m-4 0h14"/>
            </svg>
          </div>
        </div>
        <h2 class="text-lg font-semibold mb-2">Hapus Produk</h2>
        <p class="text-gray-600 mb-4">Apakah Anda yakin ingin menghapus produk ini?</p>
        <div class="flex gap-3 justify-center">
          <button
            @click="showDeleteModal = false"
            class="border border-red-500 text-red-500 px-4 py-2 rounded-lg hover:bg-red-50"
          >
            Batal
          </button>
          <button
            @click="handleDeleteProduct"
            class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>



  </div>
</template>

<script setup>
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import { ref, computed, onMounted } from "vue";
import { getCategories } from "@/get/category.get.js";
import { getProducts } from "@/get/product.get.js";
import { getProfile } from "@/get/profile.get.js";
import { addCategory } from "@/post/category.post.js";
import { addProduct } from "@/post/product.post.js";
import { deleteProduct } from "@/helper/delete/product.delete.js";

// State utama
const searchQuery = ref("");
const selectedCategory = ref("Semua");
const categories = ref([{ id: 0, name: "Semua" }]);
const products = ref([]);
const profileName = ref("...");

// modal states
const showAddCategory = ref(false);
const showAddProduct = ref(false);
const productToDelete = ref(null);
const showDeleteModal = ref(false)

const openDeleteModal = (id) => {
  productToDelete.value = id;
  showDeleteModal.value = true;
};

const handleDeleteProduct = async () => {
  const id = productToDelete.value;
  const success = await deleteProduct(id);

  if (success) {
    toast("Produk berhasil dihapus", { type: "success" });
    products.value = products.value.filter((p) => p.id !== id);
  } else {
    toast("Gagal menghapus produk", { type: "error" });
  }

  showDeleteModal.value = false;
  productToDelete.value = null;
};

// input data
const newCategoryName = ref("");
const newProduct = ref({
  category_id: "",
  name: "",
  price: "",
  picture: null,
});

// Ambil data dari API
onMounted(async () => {
  const cats = await getCategories();
  categories.value = [{ id: 0, name: "Semua" }, ...cats];

  const prods = await getProducts();
  products.value = prods;

  const profile = await getProfile();
  if (profile && profile.name) profileName.value = profile.name;
});

// tambah kategori
const handleAddCategory = async () => {
  if (!newCategoryName.value.trim()) return alert("Nama kategori wajib diisi");
  const result = await addCategory(newCategoryName.value);
  if (result) {
    categories.value.push({ id: Date.now(), name: newCategoryName.value });
    alert("Kategori berhasil ditambahkan!");
    showAddCategory.value = false;
    newCategoryName.value = "";
  }
};

// File input handler
const onFileChange = (e) => {
  const file = e.target.files[0];
  if (file) newProduct.value.picture = file;
};

// Tambah produk
const handleAddProduct = async () => {
  // Validasi form
  if (!newProduct.value.name.trim()) {
    toast("Nama produk wajib diisi", { type: "warning" });
    return;
  }
  if (!newProduct.value.picture) {
    toast("Harap pilih gambar produk", { type: "warning" });
    return;
  }

  // Cek duplikasi nama produk
  const nameExists = products.value.some(
    (p) => p.name.toLowerCase() === newProduct.value.name.toLowerCase()
  );
  if (nameExists) {
    toast("Nama produk sudah ada!", { type: "error" });
    return;
  }

  // Cek duplikasi nama file gambar (hanya nama file, bukan path)
  const pictureExists = products.value.some((p) => {
    if (!p.picture_url) return false;
    const existingFileName = p.picture_url.split("/").pop().toLowerCase();
    const newFileName = newProduct.value.picture.name.toLowerCase();
    return existingFileName === newFileName;
  });
  if (pictureExists) {
    toast("Nama file gambar sudah digunakan!", { type: "error" });
    return;
  }

  // Jika valid, kirim data
  const success = await addProduct(newProduct.value);

  if (success) {
    toast("Produk berhasil ditambahkan", { type: "success" });
    showAddProduct.value = false;

    // Refresh daftar produk
    const prods = await getProducts();
    products.value = prods;
  } else {
    toast("Gagal menambahkan produk", { type: "error" });
  }
};


// Filter produk
const filteredProducts = computed(() => {
  return products.value.filter((p) => {
    const matchCategory =
      selectedCategory.value === "Semua" ||
      p.category_name === selectedCategory.value;
    const matchSearch = p.name
      .toLowerCase()
      .includes(searchQuery.value.toLowerCase());
    return matchCategory && matchSearch;
  });
});
</script>

<style scoped>
button {
  transition: all 0.2s ease;
}
</style>
