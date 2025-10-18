import { axiosWrapper } from "@/helper/axios-wrapper";

export async function addProduct(data) {
  try {
    const formData = new FormData();
    formData.append("category_id", data.category_id);
    formData.append("name", data.name);
    formData.append("price", data.price);
    formData.append("picture", data.picture);

    // Gunakan axiosWrapper.post tapi ubah contentType agar pakai FormData
    const res = await axiosWrapper.post(
      `${import.meta.env.VITE_BASE_URL}/product`,
      formData,
      true, // tampilkan notifikasi toast success
      "multipart/form-data" // ubah contentType
    );

    return res;
  } catch (error) {
    console.error("Gagal menambah produk:", error);
    return false;
  }
}
