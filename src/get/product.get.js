import { axiosWrapper } from "@/helper/axios-wrapper.js";

export async function getProducts() {
  try {
    const res = await axiosWrapper.get(`${import.meta.env.VITE_BASE_URL}/product`);
    if (res && res.data) {
      return res.data.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.picture_url,
        category_id: item.category_id,
        category_name: item.category_name || "", // jaga-jaga kalau API mengirim nama kategori
      }));
    }
    return [];
  } catch (err) {
    console.error("Gagal mengambil produk:", err);
    return [];
  }
}
