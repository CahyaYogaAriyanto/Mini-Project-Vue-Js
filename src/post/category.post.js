import { axiosWrapper } from "@/helper/axios-wrapper.js";

export async function addCategory(name) {
  try {
    const res = await axiosWrapper.post(
      `${import.meta.env.VITE_BASE_URL}/category`,
      { name: name },       // body dikirim ke API
      true                  // tampilkan notifikasi sukses
    );

    if (res && res.status === 200) {
      return res.data;      // kembalikan data kategori baru
    } else {
      console.warn("Gagal menambah kategori:", res);
      return false;
    }
  } catch (err) {
    console.error("Error di addCategory:", err);
    return false;
  }
}
