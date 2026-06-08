// File JavaScript untuk aplikasi ERGO.CO
// Utility functions dapat ditambahkan di sini jika diperlukan

// Update badge keranjang di halaman index
function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = document.getElementById("cartCount");
  if (cartCount) {
    cartCount.textContent = cart.reduce(
      (total, item) => total + item.quantity,
      0,
    );
  }
}

// Jalankan saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
  updateCartBadge();
});
