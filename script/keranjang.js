﻿// Fungsi untuk mengambil keranjang dari localStorage
function getCart() {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
}

// Fungsi untuk menyimpan keranjang ke localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Fungsi untuk menampilkan keranjang
function renderCart() {
  let cart = getCart();

  // Pastikan harga adalah angka murni (menghapus titik jika harga berupa string dari Api.json)
  cart = cart.map((item) => ({
    ...item,
    price:
      typeof item.price === "string"
        ? parseInt(item.price.replace(/\./g, ""))
        : item.price,
  }));

  const cartList = document.getElementById("cartList");
  const emptyView = document.getElementById("emptyView");
  const summaryView = document.getElementById("summaryView");

  if (cart.length === 0) {
    cartList.innerHTML = "";
    emptyView.style.display = "block";
    summaryView.style.display = "none";
    return;
  }

  emptyView.style.display = "none";
  summaryView.style.display = "block";

  // Tampilkan setiap item
  cartList.innerHTML = cart
    .map(
      (item, idx) => `
    <div class="item">
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-price">Ukuran: ${item.size} | Rp ${item.price.toLocaleString("id-ID")}</div>
      </div>
      <div class="quantity-control">
        <button onclick="updateQuantity(${idx}, -1)">−</button>
        <span style="width: 30px; text-align: center;">${item.quantity}</span>
        <button onclick="updateQuantity(${idx}, 1)">+</button>
      </div>
      <div style="text-align: right; margin-left: 20px;">
        <div style="font-weight: bold;">Rp ${(item.price * item.quantity).toLocaleString("id-ID")}</div>
        <button onclick="deleteItem(${idx})" class="delete-btn">Hapus</button>
      </div>
    </div>
  `,
    )
    .join("");

  // Hitung total
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  document.getElementById("subtotal").textContent =
    "Rp " + subtotal.toLocaleString("id-ID");
  document.getElementById("tax").textContent =
    "Rp " + tax.toLocaleString("id-ID");
  document.getElementById("grandTotal").textContent =
    "Rp " + total.toLocaleString("id-ID");
}

// Fungsi untuk mengubah jumlah item
window.updateQuantity = function (idx, change) {
  const cart = getCart();
  cart[idx].quantity += change;

  if (cart[idx].quantity < 1) {
    cart.splice(idx, 1);
  }

  saveCart(cart);
  renderCart();
};

// Fungsi untuk menghapus item
window.deleteItem = function (idx) {
  if (confirm("Yakin ingin menghapus item ini?")) {
    const cart = getCart();
    cart.splice(idx, 1);
    saveCart(cart);
    renderCart();
  }
};

// Fungsi checkout
document.addEventListener("DOMContentLoaded", function () {
  const btnCheckout = document.getElementById("btnCheckout");
  if (btnCheckout) {
    btnCheckout.addEventListener("click", function () {
      alert("Terima kasih! Pesanan Anda berhasil diproses.");
      saveCart([]);
      renderCart();
    });
  }

  // Tampilkan keranjang saat halaman dimuat
  renderCart();
});
