// ===== Data Pesanan =====
const cart = [];

// ===== Fungsi Render Pesanan =====
function renderPesanan() {
  const pesananDiv = document.getElementById('daftar-pesanan');
  pesananDiv.innerHTML = "";

  if (cart.length === 0) {
    pesananDiv.innerHTML = "<p>Belum ada pesanan</p>";
    return;
  }

  const ul = document.createElement('ul');
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.menu} x${item.jumlah} = Rp${item.jumlah * item.harga}`;
    ul.appendChild(li);
  });
  pesananDiv.appendChild(ul);
}

// ===== Fungsi Tambah & Kurangi Pesanan =====
function tambahPesanan(menu, harga, jumlah = 1) {
  let item = cart.find(i => i.menu === menu);
  if (item) {
    item.jumlah += jumlah;
  } else {
    item = { menu, harga, jumlah };
    cart.push(item);
  }

  const qtySpan = document.getElementById("qty-" + menu);
  if (qtySpan) qtySpan.textContent = item.jumlah;

  renderPesanan();
}

function kurangiPesanan(menu) {
  let item = cart.find(i => i.menu === menu);
  if (item) {
    item.jumlah--;
    if (item.jumlah <= 0) {
      cart.splice(cart.indexOf(item), 1);
      document.getElementById("qty-" + menu).textContent = 0;
    } else {
      document.getElementById("qty-" + menu).textContent = item.jumlah;
    }
    renderPesanan();
  }
}

// ===== Render daftar pesanan dengan total =====
function renderPesanan() {
    const pesananDiv = document.getElementById('daftar-pesanan');
    pesananDiv.innerHTML = "";
  
    if (cart.length === 0) {
      pesananDiv.innerHTML = "<p>Belum ada pesanan</p>";
      return;
    }
  
    const ul = document.createElement('ul');
    let total = 0;
  
    cart.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `
        ${item.menu} x${item.jumlah} = Rp${item.jumlah * item.harga}
        <div class="pesanan-control">
          <button class="btn-minus" data-menu="${item.menu}">-</button>
          <button class="btn-plus" data-menu="${item.menu}" data-harga="${item.harga}">+</button>
          <button class="btn-remove" data-menu="${item.menu}">Hapus</button>
        </div>
      `;
      ul.appendChild(li);
      total += item.jumlah * item.harga;
    });
  
    pesananDiv.appendChild(ul);
  
    // total & tombol pesan
    const totalDiv = document.createElement('div');
    totalDiv.className = "total-pesanan";
    totalDiv.innerHTML = `
      <p><strong>Total: Rp${total}</strong></p>
      <button id="btn-checkout">Pesan Sekarang</button>
    `;
    pesananDiv.appendChild(totalDiv);
  
    // Event tombol di daftar
    document.querySelectorAll('.btn-minus').forEach(btn => {
      btn.addEventListener('click', () => kurangiPesanan(btn.dataset.menu));
    });
  
    document.querySelectorAll('.btn-plus').forEach(btn => {
      btn.addEventListener('click', () => tambahPesanan(btn.dataset.menu, parseInt(btn.dataset.harga)));
    });
  
    document.querySelectorAll('.btn-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const index = cart.findIndex(i => i.menu === btn.dataset.menu);
        if (index !== -1) {
          cart.splice(index, 1);
          document.getElementById("qty-" + btn.dataset.menu).textContent = 0;
          renderPesanan();
        }
      });
    });
  
    // event checkout
    document.getElementById("btn-checkout").addEventListener("click", () => {
      alert("Pesanan Anda berhasil dibuat!\nTotal: Rp" + total);
      cart.length = 0; // reset pesanan
      document.querySelectorAll("[id^=qty-]").forEach(span => span.textContent = "0");
      renderPesanan();
    });
  }
  

// ===== Tombol +/– di Card Menu =====
document.querySelectorAll('.plus-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // cegah klik card ikut buka modal
    tambahPesanan(btn.dataset.menu, parseInt(btn.dataset.harga));
  });
});

document.querySelectorAll('.minus-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    kurangiPesanan(btn.dataset.menu);
  });
});

// ===== Modal Deskripsi =====
const menuItems = document.querySelectorAll('.menu-item');
const modal = document.getElementById('menuModal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalPrice = document.getElementById('modal-price');
const closeBtn = document.querySelector('.close-btn');

// Kontrol Qty di Modal
let modalQty = 1;
let modalHarga = 0;
let modalMenu = "";

const modalQtySpan = document.getElementById('modal-qty');
const modalPlus = document.getElementById('modal-plus');
const modalMinus = document.getElementById('modal-minus');
const modalPesanBtn = document.getElementById('modal-pesan');

// Klik card menu → buka modal
menuItems.forEach(item => {
  item.addEventListener('click', () => {
    modalMenu = item.dataset.name;
    modalHarga = parseInt(item.dataset.price);
    modalQty = 1;

    modalTitle.textContent = modalMenu;
    modalDesc.textContent = item.dataset.desc;
    modalPrice.textContent = "Harga: Rp" + modalHarga;
    modalQtySpan.textContent = modalQty;

    modal.style.display = "block";
  });
});

// Kontrol +/– di Modal
modalPlus.addEventListener('click', () => {
  modalQty++;
  modalQtySpan.textContent = modalQty;
});

modalMinus.addEventListener('click', () => {
  if (modalQty > 1) {
    modalQty--;
    modalQtySpan.textContent = modalQty;
  }
});

// Tombol Pesan di Modal
modalPesanBtn.addEventListener('click', () => {
  tambahPesanan(modalMenu, modalHarga, modalQty);
  modal.style.display = "none";
});

// Tutup Modal
closeBtn.addEventListener('click', () => {
  modal.style.display = "none";
});

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
