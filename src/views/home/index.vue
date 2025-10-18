<template>
  <div class="min-h-screen ">
    <div class="bg-white p-5 rounded-xl">
      <!-- Header -->
      <Header
        :profileName="profileName"
        :avatarUrl="avatarUrl"
        :cartCount="cartCount"
        :totalPrice="totalPrice"
        :cartShake="cartShake"
        @add-category="showAddCategory = true"
        @add-product="showAddProduct = true"
        @toggle-cart="toggleCartView"
      />

      <div class="w-full h-[2px] bg-gray-300 my-5"></div>

      <!-- Search & Category Filter -->
      <SearchBar
        :categories="categories"
        :selectedCategory="selectedCategory"
        @select-category="selectedCategory = $event"
        @search="searchQuery = $event"
        @edit-category="openEditCategory"
        @delete-category="deleteCategory"
      />
    </div>

    <!-- Produk Grid -->
    <div
      v-if="!showCart"
      class="p-5 bg-white rounded-xl mt-4 transition-all duration-300"
    >
      <div
        v-if="filteredProducts.length > 0"
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
      >
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          @delete="openDeleteModal"
          @add-to-cart="addToCart"
        />
      </div>

      <!-- Pesan jika produk kosong -->
      <div
        v-else
        class="flex flex-col items-center justify-center py-20 text-gray-500"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-16 h-16 mb-3 opacity-50"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3 3h18M9 7v10m6-10v10M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
        <p class="text-lg font-medium">
          Tidak ada produk di kategori
          <span class="font-semibold text-blue-600">{{ selectedCategory }}</span>.
        </p>
      </div>
    </div>

    <!-- Tampilan Keranjang -->
    <CartView
      v-else
      :cartItems="cartItems"
      :totalPrice="totalPrice"
      @remove-item="removeFromCart"
      @update-qty="updateCartQuantity"
      @checkout="checkout"
      @back="toggleCartView"
    />

    <!-- Modals -->
    <div
  v-if="showAddCategory || showEditCategory || showAddProduct || showDeleteModal"
  class="fixed inset-0 z-40 bg-white"
>
  <!-- Header tetap terlihat -->
  <div class="relative z-50 bg-white p-5 rounded-xl">
    <Header
      :profileName="profileName"
      :avatarUrl="avatarUrl"
      :cartCount="cartCount"
      :totalPrice="totalPrice"
      :cartShake="cartShake"
      @add-category="showAddCategory = true"
      @add-product="showAddProduct = true"
      @toggle-cart="toggleCartView"
    />
  </div>

  <!-- Modals -->
  <div class="fixed inset-0 flex items-center justify-center z-50">
      <AddCategoryModal
        v-if="showAddCategory"
        @close="showAddCategory = false"
        @save="handleAddCategory"
      />
      <EditCategoryModal
        v-if="showEditCategory"
        :category="editingCategory"
        @close="showEditCategory = false"
        @save="handleSaveEditCategory"
        @delete="handleDeleteCategory"
      />
      <AddProductModal
        v-if="showAddProduct"
        :categories="categories.filter(c => c.name !== 'Semua')"
        @close="showAddProduct = false"
        @save="handleAddProduct"
      />
      
    </div>
  </div>
  <PaymentSuccessModal
    v-if="showPaymentSuccess"
    :total-price="lastTotal"
    @close="showPaymentSuccess = false"
  />
  <DeleteProductModal
      v-if="showDeleteModal"
      @confirm="handleDeleteProduct"
      @cancel="showDeleteModal = false"
    />
  </div>
  
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import Header from "@/components/Header.vue";
import SearchBar from "@/components/SearchBar.vue";
import ProductCard from "@/components/ProductCard.vue";
import AddCategoryModal from "@/components/AddCategoryModal.vue";
import AddProductModal from "@/components/AddProductModal.vue";
import DeleteProductModal from "@/components/DeleteProductModal.vue";
import CartView from "@/components/CartView.vue";
import { getCategories } from "@/get/category.get.js";
import { getProducts } from "@/get/product.get.js";
import { getProfile } from "@/get/profile.get.js";
import { deleteProduct } from "@/helper/delete/product.delete.js";
import { addCategory } from "@/post/category.post.js";
import { addProduct } from "@/post/product.post.js";
import EditCategoryModal from "@/components/EditCategoryModal.vue";
import PaymentSuccessModal from "@/components/PaymentSuccessModal.vue";

// --- State utama
const profileName = ref("...");
const avatarUrl = ref("https://i.pravatar.cc/40");
const categories = ref([{ id: 0, name: "Semua" }]);
const selectedCategory = ref("Semua");
const products = ref([]);
const searchQuery = ref("");

// --- Cart state
const cartItems = ref([]);
const cartShake = ref(false);
const showCart = ref(false);
const lastTotal = ref(0);

const cartCount = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.qty, 0)
);
const totalPrice = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.price * item.qty, 0)
);

// --- Modal state
const showAddCategory = ref(false);
const showAddProduct = ref(false);
const showDeleteModal = ref(false);
const productToDelete = ref(null);
const showEditCategory = ref(false);
const editingCategory = ref(null);
const showPaymentSuccess = ref(false);


// --- Fetch data
onMounted(async () => {
  const cats = await getCategories();
  categories.value = [{ id: 0, name: "Semua" }, ...cats];

  const prods = await getProducts();
  products.value = prods;

  const profile = await getProfile();
  if (profile?.name) profileName.value = profile.name;
});

// --- Filter Produk
const filteredProducts = computed(() => {
  return products.value.filter((p) => {
    const matchCategory =
      selectedCategory.value === "Semua" ||
      p.category_name?.toLowerCase() === selectedCategory.value.toLowerCase() ||
      p.category?.name?.toLowerCase() === selectedCategory.value.toLowerCase() ||
      String(p.category_id) === String(
        categories.value.find(c => c.name === selectedCategory.value)?.id
      );
    const matchSearch = p.name
      ?.toLowerCase()
      .includes(searchQuery.value.toLowerCase());
    return matchCategory && matchSearch;
  });
});


// --- Product CRUD
const openDeleteModal = (id) => {
  productToDelete.value = id;
  showDeleteModal.value = true;
};

const handleDeleteProduct = async () => {
  const success = await deleteProduct(productToDelete.value);
  if (success)
    products.value = products.value.filter(
      (p) => p.id !== productToDelete.value
    );
  showDeleteModal.value = false;
  productToDelete.value = null;
};

const deleteCategory = async (cat) => {
  await deleteCategoryAPI(cat.id);
  categories.value = categories.value.filter(c => c.id !== cat.id);
};

const handleAddCategory = async (name) => {
  const exists = categories.value.some(
    (c) => c.name.toLowerCase() === name.toLowerCase()
  );
  if (exists) {
    alert(`Kategori "${name}" sudah ada!`);
    return;
  }
  await addCategory(name);
  categories.value.push({ id: Date.now(), name });
  showAddCategory.value = false;
};

const openEditCategory = (category) => {
  editingCategory.value = { ...category };
  console.log('Edit kategori:', category.name);
  showEditCategory.value = true;
};

const handleSaveEditCategory = (updated) => {
  const duplicate = categories.value.some(
    (c) =>
      c.name.toLowerCase() === updated.name.toLowerCase() &&
      c.id !== updated.id
  );
  if (duplicate) {
    alert("Nama kategori sudah digunakan!");
    return;
  }

  const index = categories.value.findIndex((c) => c.id === updated.id);
  if (index !== -1) {
    categories.value[index].name = updated.name;
    products.value.forEach((p) => {
      if (p.category === editingCategory.value.name) {
        p.category = updated.name;
      }
    });
    showSuccessToast(`Kategori "${updated.name}" berhasil diperbarui!`);
  }
  showEditCategory.value = false;
};

// 🔹 Hapus kategori
const handleDeleteCategory = (category) => {
  categories.value = categories.value.filter((c) => c.id !== category.id);
  products.value = products.value.filter((p) => p.category !== category.name);
  showEditCategory.value = false;
};


const handleAddProduct = async (newProd) => {
  const exists = products.value.some(
    (p) => p.name.toLowerCase() === newProd.name.toLowerCase()
  );
  if (exists) {
    alert(`Produk "${newProd.name}" sudah ada!`);
    return;
  }

  await addProduct(newProd);
  products.value = await getProducts();
  showAddProduct.value = false;
};


// --- Keranjang
const addToCart = (product) => {
  const existing = cartItems.value.find((item) => item.id === product.id);
  if (existing) existing.qty += 1;
  else
    cartItems.value.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1,
    });

  cartShake.value = true;
  setTimeout(() => (cartShake.value = false), 600);
};

const removeFromCart = (id) => {
  cartItems.value = cartItems.value.filter((item) => item.id !== id);
};

const updateCartQuantity = (id, qty) => {
  const item = cartItems.value.find((i) => i.id === id);
  if (item) item.qty = Math.max(1, qty);
};


const checkout = () => {
  console.log("Checkout dipanggil ✅");
  showCart.value = false;
  showPaymentSuccess.value = true;
  lastTotal.value = totalPrice.value;
  console.log("showPaymentSuccess:", showPaymentSuccess.value);
  console.log("total:", totalPrice);
  cartItems.value = [];
};

const toggleCartView = () => {
  showCart.value = !showCart.value;
};
</script>
