import { axiosWrapper } from "@/helper/axios-wrapper.js";

export async function getCategories() {
  try {
    const res = await axiosWrapper.get(`${import.meta.env.VITE_BASE_URL}/category`);
    if (res && res.data) {
      return res.data.map((cat) => ({
        id: cat.id,
        name: cat.name,
      }));
    }
    return [];
  } catch (err) {
    console.error("Gagal mengambil kategori:", err);
    return [];
  }
}
