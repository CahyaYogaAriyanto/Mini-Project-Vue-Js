// src/delete/product.delete.js
import { axiosWrapper } from '@/helper/axios-wrapper.js';;

export const deleteProduct = async (id) => {
  try {
    const response = await axiosWrapper.delete(
      `${import.meta.env.VITE_BASE_URL}/product/${id}`
    );
    return response.status === 200;
  } catch (error) {
    console.error("Gagal menghapus produk:", error);
    return false;
  }
};
