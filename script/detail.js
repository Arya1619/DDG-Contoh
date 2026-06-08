// Fetch produk dari Api.json
let productsDb = {};
let allProducts = [];
let product = null;

// Fungsi untuk load produk dari Api.json
async function loadProductsFromJson() {
  try {
    const response = await fetch("../script/Api.json");
    if (!response.ok) throw new Error("Gagal load Api.json");
    allProducts = await response.json();

    // Konversi ke format productsDb (indexed by id)
    allProducts.forEach((product) => {
      productsDb[product.id] = {
        id: product.id,
        name: product.name,
        category: product.category || "Produk",
        price:
          typeof product.price === "string"
            ? parseInt(product.price.replace(/[^0-9]/g, ""))
            : product.price,
        description: product.description || product.name,
        image: product.image,
      };
    });
    console.log("Produk berhasil dimuat dari Api.json:", productsDb);

    // Jalankan inisialisasi tampilan setelah data siap
    initProductDisplay();
  } catch (error) {
    console.error("Error loading Api.json:", error);
  }
}

function initProductDisplay() {
  // 1. Coba ambil dari localStorage (paling cepat)
  product = JSON.parse(localStorage.getItem("selectedProduct"));

  // 2. Fallback: Ambil dari ID di URL jika localStorage kosong
  if (!product) {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get("id");
    if (productId && productsDb[productId]) {
      product = productsDb[productId];
    }
  }

  // Pasang data ke HTML
  if (product) {
    document.getElementById("productName").textContent = product.name;
    document.getElementById("productCategory").textContent = product.category;
    document.getElementById("productDescription").textContent =
      product.description || product.name;
    document.getElementById("productImage").src = product.image;
    document.getElementById("productPrice").textContent =
      "Rp " + product.price.toLocaleString("id-ID");
  } else {
    document.body.innerHTML = `<div style="text-align:center; padding:100px;"><h1>Produk Tidak Ditemukan!</h1><a href="index.html">Kembali ke Beranda</a></div>`;
  }
}

// Mulai proses
loadProductsFromJson();

// Logika Kuantitas (Plus Minus)
const qtyInput = document.getElementById("qtyInput");
document
  .getElementById("increaseQty")
  .addEventListener(
    "click",
    () => (qtyInput.value = parseInt(qtyInput.value) + 1),
  );
document.getElementById("decreaseQty").addEventListener("click", () => {
  if (parseInt(qtyInput.value) > 1)
    qtyInput.value = parseInt(qtyInput.value) - 1;
});

// Update badge keranjang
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

// Masukkan data belanja ke LocalStorage
function saveToCart(goToCart = false) {
  if (!product || !product.id) {
    alert("Error: Produk tidak ditemukan!");
    return;
  }

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const selectedSize = document.getElementById("sizeSelect").value;
  const quantity = parseInt(qtyInput.value);

  const cartItem = {
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    size: selectedSize,
    quantity: quantity,
  };

  // Cek apakah item dengan ukuran yg sama sudah ada
  const existingIndex = cart.findIndex(
    (item) => item.id === product.id && item.size === selectedSize,
  );
  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push(cartItem);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();

  if (goToCart) {
    window.location.href = "keranjang.html";
  } else {
    alert("Produk berhasil ditambahkan ke keranjang belanja!");
  }
}

document
  .getElementById("addToCartBtn")
  .addEventListener("click", () => saveToCart(false));
document
  .getElementById("buyNowBtn")
  .addEventListener("click", () => saveToCart(true));

// Update badge saat halaman dimuat
updateCartBadge();
