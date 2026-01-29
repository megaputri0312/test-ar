document.addEventListener("DOMContentLoaded", () => {
  const sky = document.querySelector("#skybox");
  const filter = document.querySelector("#brightnessFilter");

  // 🔹 Daftar semua foto panorama
  const rooms = [
    "1.jpg", "2.jpg", "3.jpg",
    "4a.jpg", "4b.jpg",
    "5_a.jpg", "5.jpg", "5b.jpg", "5c.jpg", "5d.jpg", "5e.jpg", "5f.jpg", "5g.jpg",
    "6.jpg", "6a.jpg",
    "7.jpg", "7a.jpg", "7b.jpg",
    "8.jpg", "9.jpg",
    "11.jpg", "11a.jpg", "11b.jpg",
    "12.jpg", "13.jpg", "14.jpg"
  ];

  let currentRoom = 0;
  let isDay = true; // mulai dari siang

  // 🌞🌙 Fungsi untuk mengubah tampilan siang/malam secara cepat
  function toggleLighting() {
    if (isDay) {
      // Ubah ke malam
      filter.style.background = "rgba(0, 0, 0, 0.45)";
      console.log("🌙 Mode: Malam (redup)");
    } else {
      // Ubah ke siang
      filter.style.background = "rgba(255, 255, 255, 0.15)";
      console.log("☀️ Mode: Siang (terang)");
    }

    isDay = !isDay; // ubah status tiap 2 detik
  }

  // 🔁 Ganti foto panorama
  function changeRoom() {
    const newSrc = `Asset/foto360/${rooms[currentRoom]}`;
    const img = new Image();

    img.onload = () => {
      sky.setAttribute("src", newSrc);
      console.log(`✅ Menampilkan: ${rooms[currentRoom]}`);
      currentRoom = (currentRoom + 1) % rooms.length;
    };

    img.onerror = () => {
      console.warn(`⚠️ Gagal memuat: ${newSrc}`);
      currentRoom = (currentRoom + 1) % rooms.length;
      changeRoom();
    };

    img.src = newSrc;
  }

  // 🚀 Jalankan pertama kali
  changeRoom();

  // ⏱️ Ganti foto setiap 7 detik
  setInterval(changeRoom, 7000);

  // 🔄 Ganti siang/malam setiap 2 detik
  setInterval(toggleLighting, 2000);
});
