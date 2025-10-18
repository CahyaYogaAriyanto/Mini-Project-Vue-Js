<template>
  <div class="bg-white rounded-xl shadow-sm p-5 mt-5">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-bold text-blue-700">Keranjang Belanja</h2>
    </div>

    <table class="w-full text-left border-t border-gray-200">
      <thead>
        <tr class="text-gray-500 text-sm">
          <th class="py-2">Produk</th>
          <th>Harga</th>
          <th>Jumlah</th>
          <th>Sub Total</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in cartItems" :key="item.id" class="border-t text-sm">
          <td class="py-3 flex items-center space-x-3">
            <img :src="item.image" class="w-16 h-16 rounded-lg object-cover" />
            <span class="font-medium">{{ item.name }}</span>
          </td>
          <td>Rp {{ item.price.toLocaleString() }}</td>
          <td>
            <div class="flex items-center space-x-2">
              <button @click="$emit('update-qty', item.id, item.qty - 1)" class="bg-gray-200 px-2 rounded">-</button>
              <span>{{ item.qty }}</span>
              <button @click="$emit('update-qty', item.id, item.qty + 1)" class="bg-gray-200 px-2 rounded">+</button>
            </div>
          </td>
          <td>Rp {{ (item.price * item.qty).toLocaleString() }}</td>
          <td><button @click="$emit('remove-item', item.id)" class="text-red-500 hover:underline">Hapus</button></td>
        </tr>
      </tbody>
    </table>

    <div class="flex justify-end items-center mt-5 space-x-3">
      <button @click="$emit('back')" class="bg-gray-200 px-5 py-2 rounded-lg">Kembali</button>
      <button @click="$emit('checkout')" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Bayar</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  cartItems: Array,
  totalPrice: Number
});
defineEmits(["remove-item", "update-qty", "checkout", "back"]);
</script>
