import { axiosWrapper } from "@/helper/axios-wrapper.js";
import { useAuthStore } from "@/stores/auth.store.js";

export async function getProfile() {
  try {
    const { user } = useAuthStore();
    const res = await axiosWrapper.post(
      `${import.meta.env.VITE_BASE_URL}/profile`,
      {}, // body kosong
      false 
    );

    if (res && res.data) {
      return res.data;
    } else {
      console.warn("Respons profil kosong atau format tidak sesuai:", res);
      return null;
    }
  } catch (err) {
    console.error("Gagal mengambil profil:", err);
    return null;
  }
}
