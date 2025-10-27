// Menunggu hingga seluruh konten HTML dimuat
document.addEventListener("DOMContentLoaded", function () {
  // --- Data Barang (Database) ---
  const items = [
    [
      "001",
      "Keyboard Logitek",
      60000,
      "Keyboard yang mantap untuk kantoran",
      "logitek.jpg",
    ],
    [
      "002",
      "Keyboard MSI",
      300000,
      "Keyboard gaming MSI mekanik",
      "msi.jpg",
    ],
    [
      "003",
      "Mouse Genius",
      50000,
      "Mouse Genius biar lebih pinter",
      "genius.jpeg",
    ],
    [
      "004",
      "Mouse Jerry",
      30000,
      "Mouse yang disukai kucing",
      "jerry.jpg",
    ],
  ];

  // --- State Aplikasi ---
  let cartItems = [];

  // --- Selektor DOM ---
  const listBarangContainer = document.getElementById("listBarang");
  const formItem = document.getElementById("formItem");
  const keywordInput = document.getElementById("keyword");
  const cartButton = document.getElementById("cart");
  const cartSidebar = document.getElementById("cart-sidebar");
  const closeCartButton = document.getElementById("close-cart");
  const cartItemsList = document.getElementById("cart-items-list");
  const cartTotalElement = document.getElementById("cart-total");

  // --- Fungsi Helper ---

  function getPlaceholderImage(imgName) {
    return `assets/${imgName}`;
  }

  function displayItems(itemsToShow) {
    listBarangContainer.innerHTML = "";

    if (itemsToShow.length === 0) {
      listBarangContainer.innerHTML =
        '<p class="col-12 text-center text-muted">Barang tidak ditemukan.</p>';
      return;
    }

    itemsToShow.forEach((item) => {
      const [id, name, price, description, image] = item;

      const itemCardHTML = `
                <div>
                    <div class="card">
                        <img src="${getPlaceholderImage(
                          image
                        )}" class="card-img-top" height="200px" width="200px" alt="${name}">
                        <div class="card-body">
                            <h5 class="card-title">${name}</h5>
                            <p class="card-text">${description}</p>
                            <p class="card-text">Rp ${price.toLocaleString(
                              "id-ID"
                            )}</p>
                        </div>
                        <div class="card-footer">
                            <a href="#" class="btn btn-primary btn-block add-to-cart" data-id="${id}">Add to Cart</a>
                        </div>
                    </div>
                </div>
            `;
      listBarangContainer.innerHTML += itemCardHTML;
    });
  }

  function removeCartItem(idToRemove) {
    const indexToRemove = cartItems.findIndex(
      (cartItem) => cartItem.id === idToRemove
    );
    if (indexToRemove > -1) {
      cartItems.splice(indexToRemove, 1);
    }
  }

  function displayCartItems() {
    cartItemsList.innerHTML = "";
    let totalHarga = 0;
    let totalItems = 0;

    if (cartItems.length === 0) {
      cartItemsList.innerHTML =
        '<p class="text-muted text-center">Keranjang masih kosong.</p>';
    } else {
      cartItems.forEach((cartItem) => {
        const itemDetails = items.find(
          (item) => item[0] === cartItem.id
        );
        if (!itemDetails) return;

        const [id, name, price, description, image] = itemDetails;
        const quantity = cartItem.quantity;

        totalHarga += price * quantity;
        totalItems += quantity;

        const cartItemHTML = `
                    <div class="cart-item">
                        <img src="${getPlaceholderImage(
                          image
                        )}" alt="${name}">
                        <div class="cart-item-details">
                            <small>${name}</small>
                            <strong>Rp ${price.toLocaleString(
                              "id-ID"
                            )}</strong>
                            <div class="mt-2">
                                <button class="btn btn-outline-secondary btn-sm btn-qty-decrease" data-id="${id}">-</button>
                                <span class="mx-2">x${quantity}</span>
                                <button class="btn btn-outline-secondary btn-sm btn-qty-increase" data-id="${id}">+</button>
                            </div>
                        </div>
                        <button class="btn btn-danger btn-sm remove-from-cart" data-id="${id}">X</button>
                    </div>
                `;
        cartItemsList.innerHTML += cartItemHTML;
      });
    }

    cartTotalElement.innerText = `Rp ${totalHarga.toLocaleString(
      "id-ID"
    )}`;
    cartButton.innerHTML = `<i class="fas fa-shopping-cart"></i>(${totalItems})`;
  }

  // --- Event Listeners ---

  formItem.addEventListener("submit", function (event) {
    event.preventDefault();
    const searchTerm = keywordInput.value.toLowerCase();

    const filteredItems = items.filter((item) => {
      const itemName = item[1].toLowerCase();
      return itemName.includes(searchTerm);
    });

    displayItems(filteredItems);
  });

  listBarangContainer.addEventListener("click", function (event) {
    if (event.target.classList.contains("add-to-cart")) {
      event.preventDefault();
      const clickedId = event.target.getAttribute("data-id");

      const existingCartItem = cartItems.find(
        (cartItem) => cartItem.id === clickedId
      );

      if (existingCartItem) {
        existingCartItem.quantity++;
      } else {
        cartItems.push({ id: clickedId, quantity: 1 });
      }

      displayCartItems();
      cartSidebar.classList.add("open");
    }
  });

  cartButton.addEventListener("click", function () {
    cartSidebar.classList.add("open");
  });

  closeCartButton.addEventListener("click", function () {
    cartSidebar.classList.remove("open");
  });

  // --- Tutup sidebar saat klik di luar ---
  document.addEventListener("click", function (event) {
    const isSidebarOpen = cartSidebar.classList.contains("open");
    const isClickInsideSidebar =
      event.target.closest("#cart-sidebar");
    const isClickOnCartButton = event.target.closest("#cart");
    const isClickOnAddToCart = event.target.closest(".add-to-cart");

    if (
      isSidebarOpen &&
      !isClickInsideSidebar &&
      !isClickOnCartButton &&
      !isClickOnAddToCart
    ) {
      cartSidebar.classList.remove("open");
    }
  });

  // --- Aksi di dalam Keranjang ---
  cartItemsList.addEventListener("click", function (event) {
    const target = event.target;
    const clickedId = target.getAttribute("data-id");

    if (!clickedId) return;

    // Ini mencegah listener "klik di luar" berjalan
    event.stopPropagation();

    const cartItem = cartItems.find((item) => item.id === clickedId);
    if (!cartItem) return;

    if (target.classList.contains("btn-qty-increase")) {
      cartItem.quantity++;
    } else if (target.classList.contains("btn-qty-decrease")) {
      cartItem.quantity--;
      if (cartItem.quantity <= 0) {
        removeCartItem(clickedId);
      }
    } else if (target.classList.contains("remove-from-cart")) {
      removeCartItem(clickedId);
    }

    displayCartItems();
  });

  // --- Inisialisasi Aplikasi ---
  displayItems(items);
  displayCartItems();
});
