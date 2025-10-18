<template>
  <div class="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden transition-transform hover:scale-105">
    <div class="relative">
      <img :src="product.image" class="w-full h-40 object-cover"/>
      <button @click="$emit('delete', product.id)" class="absolute bottom-2 right-2 bg-white/80 text-red-600 p-2 rounded-lg shadow hover:bg-red-600 hover:text-white transition">
          <i class="pi pi-trash text-xl"></i>
      </button>
    </div>
    <div class="p-3 flex flex-col">
      <h3 class="text-gray-800 font-semibold text-sm truncate">{{ product.name }}</h3>
      <p class="text-green-600 font-bold text-sm mb-2">Rp {{ product.price.toLocaleString() }}</p>
      <button @click="$emit('add-to-cart', product)" class="mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition">+ Keranjang</button>
    </div>
  </div>
</template>

<script setup>
defineProps({ product: Object });
defineEmits(['delete','add-to-cart']);
</script>
