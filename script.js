// ==========================================
// 1. KONFIGURASI KODE PROMO & DATABASE PRODUK READY STOCK
//    (Edit daftar kode promo di sini; sinkronkan juga dengan api/checkout.js)
// ==========================================
const DAFTAR_KODE_PROMO = {
    JUVE10: {
        tipe: "persen",
        nilai: 10,
        label: "Diskon 10%",
        minBelanja: 0
    },
    FINOALLAFINE: {
        tipe: "persen",
        nilai: 15,
        label: "Diskon 15%",
        minBelanja: 0
    },
    BIANCONERI25: {
        tipe: "nominal",
        nilai: 25000,
        label: "Potongan Rp 25.000",
        minBelanja: 26000
    }
};

// Katalog Produk Ready Stock dari Tokopedia Bianconeristore (Harga normal sebelum promo)
const DATABASE_PRODUK = [
    {
        id: 1,
        nama: "BNCNR Basic Oversized Tshirt Cotton Combed 20s Premium",
        harga: 90000,
        kategori: "kaos",
        stok: { S: 3, M: 5, L: 5, XL: 4, "2XL": 2 },
        deskripsi: "Kaos oversized basic berbahan Cotton Combed 20s premium. Tersedia varian warna Hitam dan Putih yang nyaman untuk pemakaian harian.",
        gambar: "images/bncnr-basic-oversized-tshirt.webp"
    },
    {
        id: 2,
        nama: "Tshirt BW Zebra",
        harga: 119000,
        kategori: "kaos",
        stok: { M: 4, L: 5, XL: 3 },
        deskripsi: "Kaos edisi BW Zebra bernuansa hitam-putih khas Bianconeri dengan bahan katun nyaman dan sablon presisi.",
        gambar: "images/tshirt-bw-zebra.webp"
    },
    {
        id: 3,
        nama: "Tshirt Fino Alla Fine BNCNR",
        harga: 119000,
        kategori: "kaos",
        stok: { M: 4, L: 5, XXL: 2 },
        deskripsi: "Kaos bertema Fino Alla Fine BNCNR dengan desain ikonik pendukung Juventus, cocok dipakai santai maupun nobar.",
        gambar: "images/tshirt-fino-alla-fine-bncnr.webp"
    },
    {
        id: 4,
        nama: "Tshirt Always Bianconeri",
        harga: 69000,
        kategori: "kaos",
        stok: { S: 3, M: 5, L: 5, XL: 4, XXL: 2 },
        deskripsi: "Kaos kasual Always Bianconeri berbahan adem dengan pilihan ukuran lengkap dari S hingga XXL.",
        gambar: "images/tshirt-always-bianconeri.webp"
    },
    {
        id: 5,
        nama: "Tshirt BNCNR Basic Pocket Tees",
        harga: 69000,
        kategori: "kaos",
        stok: { M: 4, L: 5, XL: 4, XXL: 2 },
        deskripsi: "Kaos saku basic BNCNR bergaya minimalis (varian Broken White / Misty Grey) untuk tampilan kasual sehari-hari.",
        gambar: "images/tshirt-bncnr-basic-pocket-tees.webp"
    },
    {
        id: 6,
        nama: "Sweater Bianconeri People",
        harga: 249000,
        kategori: "jaket",
        stok: { S: 2, M: 4, L: 4, XL: 3, XXL: 2 },
        deskripsi: "Sweater crewneck warna hitam bertema Bianconeri People dengan bahan hangat, lembut, dan jahitan rapi.",
        gambar: "images/sweater-bianconeri-people.webp"
    },
    {
        id: 7,
        nama: "Hoodie Vivere Ultras Juventus",
        harga: 299000,
        kategori: "jaket",
        stok: { S: 2, M: 4, L: 4, XL: 3, XXL: 2 },
        deskripsi: "Jaket hoodie bertema Vivere Ultras Juventus berbahan tebal dan nyaman dipakai saat cuaca dingin maupun acara komunitas.",
        gambar: "images/hoodie-vivere-ultras-juventus.webp"
    },
    {
        id: 8,
        nama: "3rd Kit 20/21",
        harga: 599000,
        kategori: "jersey",
        stok: { S: 2, M: 3, L: 3, XL: 2 },
        deskripsi: "Jersey Juventus 3rd Kit musim 20/21 original ready stock dengan material breathable berkualitas tinggi.",
        gambar: "images/3rd-kit-20-21.webp"
    },
    {
        id: 9,
        nama: "Nameset VUCINIC 9 Juventus Home 12-13",
        harga: 180000,
        kategori: "jersey",
        stok: 5,
        deskripsi: "Nameset VUCINIC nomor 9 untuk jersey Juventus Home musim 12-13, siap pasang dengan press panas.",
        gambar: "images/nameset-vucinic-9-home-12-13.webp"
    },
    {
        id: 10,
        nama: "Bucket Hat Fino Alla Fine",
        harga: 80000,
        kategori: "aksesoris",
        stok: 8,
        deskripsi: "Bucket hat bertema Fino Alla Fine untuk melengkapi gaya kasual saat nonton bareng atau aktivitas luar ruangan.",
        gambar: "images/bucket-hat-fino-alla-fine.webp"
    },
    {
        id: 11,
        nama: "Juventus Knitted Hat White Stripe Black",
        harga: 280000,
        kategori: "aksesoris",
        stok: 5,
        deskripsi: "Topi rajut (knitted beanie hat) Juventus warna putih dengan strip hitam, hangat dan nyaman dikenakan.",
        gambar: "images/juventus-knitted-hat-white-stripe.webp"
    },
    {
        id: 12,
        nama: "Syal Juventus Grande Buffon Scarf",
        harga: 299000,
        kategori: "aksesoris",
        stok: 6,
        deskripsi: "Syal rajut kolektor Grande Buffon dengan detail grafis klasik untuk suporter setia Juventus.",
        gambar: "images/syal-juventus-grande-buffon.webp"
    },
    {
        id: 13,
        nama: "Bendera JUVENTUS SMALL STRIPED LOGO FLAG",
        harga: 230000,
        kategori: "aksesoris",
        stok: 5,
        deskripsi: "Bendera Juventus motif garis hitam-putih ukuran kecil lengkap dengan logo klub untuk dekorasi kamar atau tribun.",
        gambar: "images/bendera-juventus-small-striped-flag.webp"
    },
    {
        id: 14,
        nama: "Juventus Kid Mini Slingbag",
        harga: 170000,
        kategori: "aksesoris",
        stok: 5,
        deskripsi: "Tas selempang mini bertema Juventus untuk anak maupun koleksi praktis membawa barang esensial.",
        gambar: "images/juventus-kid-mini-slingbag.webp"
    },
    {
        id: 15,
        nama: "Bianconeri Acrylic Keychain Collection",
        harga: 20000,
        kategori: "aksesoris",
        stok: 15,
        deskripsi: "Gantungan kunci koleksi Bianconeri berbahan akrilik tebal dan jernih dengan desain eksklusif.",
        gambar: "images/bianconeri-acrylic-keychain.webp"
    },
    {
        id: 16,
        nama: "BNCNR Jvnts Sticker Pack A5",
        harga: 25000,
        kategori: "aksesoris",
        stok: 20,
        deskripsi: "Paket stiker bertema BNCNR Jvnts ukuran A5, cocok ditempel pada laptop, botol minum, atau helm.",
        gambar: "images/bncnr-jvnts-sticker-pack-a5.webp"
    },
    {
        id: 17,
        nama: "J Logo Emblem Sticker",
        harga: 10000,
        kategori: "aksesoris",
        stok: 25,
        deskripsi: "Stiker emblem logo J warna hitam dengan potongan rapi dan daya rekat kuat.",
        gambar: "images/j-logo-emblem-sticker.webp"
    },
    {
        id: 18,
        nama: "Pop socket Juventus BNCNR Logo",
        harga: 25000,
        kategori: "aksesoris",
        stok: 12,
        deskripsi: "Pop socket pegangan smartphone dengan logo Juventus BNCNR agar ponsel lebih nyaman digenggam.",
        gambar: "images/pop-socket-juventus-bncnr.webp"
    },
    {
        id: 19,
        nama: "Bantal Perisai Scudetto",
        harga: 50000,
        kategori: "aksesoris",
        stok: 6,
        deskripsi: "Bantal dekorasi berbentuk perisai Scudetto dengan warna khas hitam-putih, empuk untuk sofa atau kamar.",
        gambar: "images/bantal-perisai-scudetto.webp"
    },
    {
        id: 20,
        nama: "Juventus Pen #FinoAllaFine",
        harga: 90000,
        kategori: "aksesoris",
        stok: 10,
        deskripsi: "Pulpen merchandise Juventus edisi #FinoAllaFine dengan desain elegan untuk kebutuhan tulis dan koleksi.",
        gambar: "images/juventus-pen-finoallafine.webp"
    },
    {
        id: 21,
        nama: "Juventus FAF Pen",
        harga: 90000,
        kategori: "aksesoris",
        stok: 10,
        deskripsi: "Pulpen koleksi Juventus FAF dengan pegangan nyaman dan logo klub resmi.",
        gambar: "images/juventus-faf-pen.webp"
    },
    {
        id: 22,
        nama: "Juventus wristband white",
        harga: 130000,
        kategori: "aksesoris",
        stok: 7,
        deskripsi: "Wristband olahraga warna putih bertema Juventus, nyaman menyerap keringat saat beraktivitas.",
        gambar: "images/juventus-wristband-white.webp"
    },
    {
        id: 23,
        nama: "Gelang Juventun woven bracelet",
        harga: 130000,
        kategori: "aksesoris",
        stok: 7,
        deskripsi: "Gelang kain tenun (woven bracelet) bertema Juventus yang ringan dan awet untuk pemakaian harian.",
        gambar: "images/gelang-juventus-woven-bracelet.webp"
    },
    {
        id: 24,
        nama: "Juventu tricolore wristband / Handuk tangan Juventus - original",
        harga: 170000,
        kategori: "aksesoris",
        stok: 5,
        deskripsi: "Wristband tricolore sekaligus handuk tangan original Juventus untuk olahraga dan koleksi suporter.",
        gambar: "images/juventus-tricolore-wristband-towel.webp"
    }
];

function muatKeranjangDariStorage() {
    try {
        const raw = JSON.parse(localStorage.getItem('cart')) || [];
        if (!Array.isArray(raw)) return [];
        return raw.filter(item =>
            DATABASE_PRODUK.some(p => p.id === item.id && p.nama === item.nama)
        );
    } catch {
        return [];
    }
}

let keranjang = muatKeranjangDariStorage();
let kategoriAktif = "semua";
let kataKunciSearch = "";
let kodePromoAktif = null;
let transaksiAktif = null;

// Helper kalkulasi stok, keranjang, dan promo
function dapatkanStokTersedia(produk, ukuran) {
    if (produk && typeof produk.stok === 'object') {
        return produk.stok[ukuran] || 0;
    }
    return produk ? produk.stok : 0;
}

function hitungTotalStokGlobal(produk) {
    if (produk && typeof produk.stok === 'object') {
        return Object.values(produk.stok).reduce((a, b) => a + b, 0);
    }
    return produk ? produk.stok : 0;
}

function hitungTotalKeranjang() {
    return keranjang.reduce((sum, item) => sum + item.harga * item.jumlah, 0);
}

function formatRupiah(nominal) {
    return `Rp ${Math.round(Number(nominal || 0)).toLocaleString('id-ID')}`;
}

function evaluasiKodePromo(kodeInput, subtotal) {
    const kode = String(kodeInput || "").trim().toUpperCase();
    if (!kode) {
        return { valid: false, kode: "", diskon: 0, totalAkhir: subtotal, pesan: "Masukkan kode promo terlebih dahulu." };
    }

    const aturan = DAFTAR_KODE_PROMO[kode];
    if (!aturan) {
        return { valid: false, kode, diskon: 0, totalAkhir: subtotal, pesan: `Kode promo "${kode}" tidak valid atau tidak ditemukan.` };
    }

    const minBelanja = Number(aturan.minBelanja || 0);
    if (subtotal <= 0) {
        return { valid: false, kode, diskon: 0, totalAkhir: 0, pesan: "Keranjang belanja masih kosong." };
    }

    if (subtotal < minBelanja) {
        return {
            valid: false,
            kode,
            diskon: 0,
            totalAkhir: subtotal,
            pesan: `Kode promo ${kode} memerlukan minimal belanja ${formatRupiah(minBelanja)}.`
        };
    }

    let diskon = 0;
    if (aturan.tipe === "persen") {
        diskon = Math.round((subtotal * aturan.nilai) / 100);
    } else if (aturan.tipe === "nominal") {
        diskon = Math.round(aturan.nilai);
    }

    if (diskon <= 0 || subtotal - diskon < 1) {
        return {
            valid: false,
            kode,
            diskon: 0,
            totalAkhir: subtotal,
            pesan: `Subtotal belanja belum memenuhi syarat potongan kode promo ${kode}.`
        };
    }

    const totalAkhir = Math.round(subtotal - diskon);
    return {
        valid: true,
        kode,
        aturan,
        diskon,
        totalAkhir,
        pesan: `Kode promo ${kode} berhasil dipakai! Hemat ${formatRupiah(diskon)}`
    };
}

function hitungRingkasanCheckout() {
    const subtotal = hitungTotalKeranjang();
    if (!kodePromoAktif) {
        return { subtotal, promoCode: null, diskon: 0, totalAkhir: subtotal };
    }

    const hasil = evaluasiKodePromo(kodePromoAktif, subtotal);
    if (!hasil.valid) {
        return { subtotal, promoCode: null, diskon: 0, totalAkhir: subtotal };
    }

    return {
        subtotal,
        promoCode: hasil.kode,
        diskon: hasil.diskon,
        totalAkhir: hasil.totalAkhir
    };
}

// ==========================================
// 2. RENDER PRODUK PADA HALAMAN UTAMA
// ==========================================
function renderProduk() {
    const container = document.getElementById("produk-container");
    if (!container) return;
    container.innerHTML = "";

    const produkDifilter = DATABASE_PRODUK.filter(produk => {
        const cocokKategori = kategoriAktif === "semua" || produk.kategori === kategoriAktif;
        const cocokSearch = produk.nama.toLowerCase().includes(kataKunciSearch.toLowerCase());
        return cocokKategori && cocokSearch;
    });

    if (produkDifilter.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#888;">Produk tidak ditemukan.</p>`;
        return;
    }

    produkDifilter.forEach(produk => {
        const totalDiKeranjang = keranjang
            .filter(item => item.id === produk.id)
            .reduce((sum, item) => sum + item.jumlah, 0);

        const totalStokAwal = hitungTotalStokGlobal(produk);
        const sisaStokGlobalReal = totalStokAwal - totalDiKeranjang;

        let tombolHTML = "";
        if (totalStokAwal === 0) {
            tombolHTML = `<button class="btn-add-cart" style="background:#ccc; border-color:#ccc; cursor:not-allowed;" disabled>Stok Habis</button>`;
        } else if (sisaStokGlobalReal <= 0) {
            tombolHTML = `<button class="btn-add-cart" style="background:#888; border-color:#888; cursor:not-allowed;" disabled>Stok Mentok</button>`;
        } else {
            tombolHTML = `<button class="btn-add-cart" onclick="tambahKeKeranjang(${produk.id})"><i class="fa-solid fa-cart-plus"></i> Tambah Ke Keranjang</button>`;
        }

        const labelStok = (typeof produk.stok === 'object') ? "Total Sisa Stok" : "Sisa Stok";

        const card = document.createElement("div");
        card.className = "card-produk";
        card.innerHTML = `
            <div class="img-container" onclick="bukaDetailProduk(${produk.id})" style="cursor:pointer;">
                <span class="badge-ready">Ready Stock</span>
                <img src="${produk.gambar}" alt="${produk.nama}" loading="lazy">
            </div>
            <div class="info-produk">
                <h3 class="nama-produk" onclick="bukaDetailProduk(${produk.id})" style="cursor:pointer;">${produk.nama}</h3>
                <p style="font-size: 0.85rem; color: #777; margin-bottom: 5px;">${labelStok}: <strong>${sisaStokGlobalReal}</strong></p>
                <p class="harga-produk">${formatRupiah(produk.harga)}</p>
                ${tombolHTML}
            </div>
        `;
        container.appendChild(card);
    });
}

// ==========================================
// 3. FITUR DETAIL MODAL PRODUK & SELECT UKURAN
// ==========================================
function bukaDetailProduk(idProduk) {
    const produk = DATABASE_PRODUK.find(p => p.id === idProduk);
    if (!produk) return;

    let modalContainer = document.getElementById("detail-modal-container");
    if (!modalContainer) {
        modalContainer = document.createElement("div");
        modalContainer.id = "detail-modal-container";
        document.body.appendChild(modalContainer);
    }

    modalContainer.style.position = "fixed";
    modalContainer.style.top = "0";
    modalContainer.style.left = "0";
    modalContainer.style.width = "100%";
    modalContainer.style.height = "100%";
    modalContainer.style.backgroundColor = "rgba(0,0,0,0.8)";
    modalContainer.style.display = "flex";
    modalContainer.style.alignItems = "center";
    modalContainer.style.justifyContent = "center";
    modalContainer.style.zIndex = "999999";
    modalContainer.style.visibility = "visible";
    modalContainer.style.opacity = "1";

    let opsiUkuranHTML = "";
    if (typeof produk.stok === 'object') {
        opsiUkuranHTML = `
            <div style="margin: 15px 0; text-align: left;">
                <label style="font-weight: bold; display: block; margin-bottom: 5px; color:#333;">Pilih Ukuran:</label>
                <select id="select-ukuran" style="padding: 10px; width: 100%; border-radius: 6px; border: 1px solid #bbb; font-size:1rem; cursor:pointer;">
                    ${Object.keys(produk.stok).map(size => {
                        const terpakaiDiKeranjang = keranjang.find(item => item.id === idProduk && item.ukuran === size)?.jumlah || 0;
                        const sisaPerSize = produk.stok[size] - terpakaiDiKeranjang;
                        const teksDisabled = sisaPerSize <= 0 ? "disabled" : "";
                        const teksStok = sisaPerSize <= 0 ? "(Habis)" : `(Stok: ${sisaPerSize})`;
                        return `<option value="${size}" ${teksDisabled}>Size ${size} ${teksStok}</option>`;
                    }).join("")}
                </select>
            </div>
        `;
    }

    const totalDiKeranjang = keranjang.filter(item => item.id === idProduk).reduce((sum, item) => sum + item.jumlah, 0);
    const sisaStokGlobalReal = hitungTotalStokGlobal(produk) - totalDiKeranjang;

    let tombolBeliModal = "";
    if (sisaStokGlobalReal <= 0) {
        tombolBeliModal = `<button class="btn-submit-order" style="background:#555; width:100%; cursor:not-allowed;" disabled>Stok Seluruhnya Habis</button>`;
    } else {
        tombolBeliModal = `<button class="btn-submit-order" style="width:100%; background:#000; color:#fff; padding:12px; border:none; border-radius:6px; font-weight:bold; cursor:pointer;" onclick="tambahKeKeranjang(${produk.id})">Konfirmasi &amp; Masuk Keranjang</button>`;
    }

    const infoStokTeks = (typeof produk.stok === 'object')
        ? `Sisa Total Stok Semua Ukuran: <strong>${sisaStokGlobalReal}</strong>`
        : `Sisa Stok: <strong>${sisaStokGlobalReal}</strong>`;

    modalContainer.innerHTML = `
        <div class="modal-content" style="background:#fff; padding:25px; border-radius:12px; max-width:440px; width:90%; box-shadow:0 20px 40px rgba(0,0,0,0.5); max-height:80vh; overflow-y:auto; position:relative; box-sizing: border-box;">
            <span onclick="tutupDetailModal()" style="position:absolute; right:20px; top:10px; font-size:32px; cursor:pointer; font-weight:bold; color:#000; z-index: 10;">&times;</span>
            <img src="${produk.gambar}" alt="${produk.nama}" style="width:100%; max-height:220px; object-fit:cover; border-radius:8px;">
            <h2 style="margin-top:15px; font-size:1.35rem; text-align:left; color:#000; font-weight:bold;">${produk.nama}</h2>
            <p style="color:#146c2e; font-size:1.25rem; font-weight:bold; text-align:left; margin: 5px 0;">${formatRupiah(produk.harga)}</p>
            <p style="color:#555; font-size:0.88rem; text-align:left; line-height:1.5; margin-bottom:10px;">${produk.deskripsi}</p>
            <p style="font-size: 0.85rem; color: #666; text-align:left;">${infoStokTeks}</p>
            ${opsiUkuranHTML}
            <div style="margin-top:20px;">
                ${tombolBeliModal}
            </div>
        </div>
    `;
}

function tutupDetailModal() {
    const modalContainer = document.getElementById("detail-modal-container");
    if (modalContainer) {
        modalContainer.style.visibility = "hidden";
        modalContainer.style.opacity = "0";
    }
}

// ==========================================
// 4. SISTEM LOGIKA KERANJANG
// ==========================================
function toggleCart() {
    const sidebar = document.getElementById("cart-sidebar");
    if (sidebar) sidebar.classList.toggle("open");
}

function tambahKeKeranjang(idProduk) {
    const produkAsli = DATABASE_PRODUK.find(p => p.id === idProduk);
    if (!produkAsli) return;

    const selectUkuran = document.getElementById("select-ukuran");
    const modalContainer = document.getElementById("detail-modal-container");
    const modalTerbuka = modalContainer && modalContainer.style.opacity === "1";

    if (typeof produkAsli.stok === 'object' && !modalTerbuka) {
        bukaDetailProduk(idProduk);
        tampilkanToast("Silakan tentukan ukuran terlebih dahulu.", "#111");
        return;
    }

    let ukuranDipilih = "-";
    if (selectUkuran && typeof produkAsli.stok === 'object') {
        ukuranDipilih = selectUkuran.value;
    }

    const batasStokToko = dapatkanStokTersedia(produkAsli, ukuranDipilih);
    const produkDiKeranjang = keranjang.find(item => item.id === idProduk && item.ukuran === ukuranDipilih);
    const jumlahDiKeranjang = produkDiKeranjang ? produkDiKeranjang.jumlah : 0;

    if (jumlahDiKeranjang >= batasStokToko) {
        tampilkanToast(`Stok Size ${ukuranDipilih} sudah mencapai batas maksimal.`, "#dc3545");
        return;
    }

    if (produkDiKeranjang) {
        produkDiKeranjang.jumlah += 1;
    } else {
        keranjang.push({ ...produkAsli, jumlah: 1, ukuran: ukuranDipilih });
    }

    tampilkanToast(`Berhasil masuk keranjang (${ukuranDipilih}).`, "#198754");

    tutupDetailModal();
    saveKeLocalStorage();
    updateKeranjangUI();
    renderProduk();
}

function ubahJumlahItem(idProduk, ukuran, aksi) {
    const item = keranjang.find(entry => entry.id === idProduk && entry.ukuran === ukuran);
    const produkAsli = DATABASE_PRODUK.find(p => p.id === idProduk);
    if (!item || !produkAsli) return;

    if (aksi === "tambah") {
        const batasStokToko = dapatkanStokTersedia(produkAsli, ukuran);
        if (item.jumlah >= batasStokToko) {
            tampilkanToast("Stok ukuran ini sudah habis.", "#dc3545");
            return;
        }
        item.jumlah += 1;
    } else if (aksi === "kurang") {
        item.jumlah -= 1;
        if (item.jumlah <= 0) {
            hapusDariKeranjang(idProduk, ukuran);
            return;
        }
    }

    sinkronkanPromoDenganKeranjang();
    saveKeLocalStorage();
    updateKeranjangUI();
    renderProduk();
}

function hapusDariKeranjang(idProduk, ukuran) {
    keranjang = keranjang.filter(item => !(item.id === idProduk && item.ukuran === ukuran));
    sinkronkanPromoDenganKeranjang();
    saveKeLocalStorage();
    updateKeranjangUI();
    renderProduk();
}

function sinkronkanPromoDenganKeranjang() {
    if (!kodePromoAktif) return;
    const subtotal = hitungTotalKeranjang();
    const cek = evaluasiKodePromo(kodePromoAktif, subtotal);
    if (!cek.valid) {
        kodePromoAktif = null;
        resetPromoInputUI();
    }
}

function kosongkanKeranjang() {
    localStorage.removeItem('cart');
    keranjang = [];
    kodePromoAktif = null;
    resetPromoInputUI();
    updateKeranjangUI();
    renderProduk();
}

function updateKeranjangUI() {
    const itemsContainer = document.getElementById("cart-items-container");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    if (!itemsContainer) return;
    itemsContainer.innerHTML = "";

    let totalHarga = 0;
    let totalBarang = 0;

    if (keranjang.length === 0) {
        itemsContainer.innerHTML = `<p class="cart-empty-msg">Keranjang belanja masih kosong.</p>`;
    } else {
        keranjang.forEach(item => {
            totalHarga += item.harga * item.jumlah;
            totalBarang += item.jumlah;

            const produkAsli = DATABASE_PRODUK.find(p => p.id === item.id);
            const batasStokToko = produkAsli ? dapatkanStokTersedia(produkAsli, item.ukuran) : 0;
            const tombolPlusDisabled = item.jumlah >= batasStokToko ? "disabled style='cursor:not-allowed; opacity:0.5;'" : "";

            const infoUkuranHTML = (item.ukuran !== "-")
                ? `<span style="background: #222; color: #fff; padding: 2px 6px; font-size: 0.72rem; border-radius: 4px; font-weight: bold; margin-right: 5px;">Size: ${item.ukuran}</span>`
                : "";

            const itemRow = document.createElement("div");
            itemRow.className = "cart-item";
            itemRow.innerHTML = `
                <div class="cart-item-detail">
                    <h4>${item.nama}</h4>
                    <div style="margin: 4px 0; display: flex; align-items: center;">
                        ${infoUkuranHTML}
                        <p style="margin:0; font-size:0.9rem; color:#444;">${formatRupiah(item.harga)}</p>
                    </div>
                    <div style="display: flex; align-items: center; gap: 10px; margin-top: 5px;">
                        <button onclick="ubahJumlahItem(${item.id}, '${item.ukuran}', 'kurang')" style="padding: 2px 8px; cursor:pointer;">-</button>
                        <span style="font-weight:bold;">${item.jumlah}</span>
                        <button onclick="ubahJumlahItem(${item.id}, '${item.ukuran}', 'tambah')" ${tombolPlusDisabled} style="padding: 2px 8px; cursor:pointer;">+</button>
                    </div>
                </div>
                <i class="fa-solid fa-trash remove-btn" onclick="hapusDariKeranjang(${item.id}, '${item.ukuran}')" title="Hapus item"></i>
            `;
            itemsContainer.appendChild(itemRow);
        });
    }

    if (cartCount) cartCount.innerText = totalBarang;
    if (cartTotal) cartTotal.innerText = formatRupiah(totalHarga);
    updateCheckoutSummaryUI();
}

function saveKeLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(frame_cart_data_cleaner(keranjang)));
}

function frame_cart_data_cleaner(arrayKeranjang) {
    return arrayKeranjang.map(item => ({
        id: item.id,
        nama: item.nama,
        harga: item.harga,
        kategori: item.kategori,
        jumlah: item.jumlah,
        ukuran: item.ukuran,
        gambar: item.gambar
    }));
}

// ==========================================
// 5. SISTEM KATEGORI FILTER & SEARCH
// ==========================================
function inisialisasiFilterDanSearch() {
    const tombolKategori = document.querySelectorAll(".btn-kategori");
    tombolKategori.forEach(btn => {
        btn.addEventListener("click", function() {
            tombolKategori.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            kategoriAktif = this.getAttribute("data-kategori") || "semua";
            renderProduk();
        });
    });

    const inputPencarian = document.getElementById("search-input");
    if (inputPencarian) {
        inputPencarian.addEventListener("input", function(e) {
            kataKunciSearch = e.target.value;
            renderProduk();
        });
    }
}

// ==========================================
// 6. POP-UP TOAST NOTIFIKASI
// ==========================================
function tampilkanToast(pesan, warnaBackground = "#333") {
    let toast = document.getElementById("toast-notif");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast-notif";
        toast.style = "position:fixed; bottom:20px; left:50%; transform:translateX(-50%); padding:12px 24px; color:#fff; border-radius:6px; font-weight:600; z-index:999999; transition:opacity 0.3s ease; opacity:0; pointer-events:none; box-shadow:0 6px 18px rgba(0,0,0,0.25);";
        document.body.appendChild(toast);
    }
    toast.style.backgroundColor = warnaBackground;
    toast.innerText = pesan;
    toast.style.opacity = "1";

    setTimeout(() => {
        toast.style.opacity = "0";
    }, 2600);
}

// ==========================================
// 7. KODE PROMO, CHECKOUT & PEMBAYARAN QRIS CORE API
// ==========================================
function resetPromoInputUI() {
    const promoInput = document.getElementById("promo-code-input");
    const btnApply = document.getElementById("btn-apply-promo");
    const btnRemove = document.getElementById("btn-remove-promo");
    const feedback = document.getElementById("promo-feedback");

    if (promoInput) {
        promoInput.value = "";
        promoInput.disabled = false;
    }
    if (btnApply) btnApply.hidden = false;
    if (btnRemove) btnRemove.hidden = true;
    if (feedback) {
        feedback.hidden = true;
        feedback.innerText = "";
        feedback.className = "promo-feedback";
    }
}

function updateCheckoutSummaryUI() {
    const subtotalEl = document.getElementById("checkout-subtotal-preview");
    const discountRowEl = document.getElementById("checkout-discount-row");
    const discountLabelEl = document.getElementById("checkout-discount-label");
    const discountEl = document.getElementById("checkout-discount-preview");
    const totalEl = document.getElementById("checkout-total-preview");

    const promoInput = document.getElementById("promo-code-input");
    const btnApply = document.getElementById("btn-apply-promo");
    const btnRemove = document.getElementById("btn-remove-promo");

    const ringkasan = hitungRingkasanCheckout();

    if (subtotalEl) subtotalEl.innerText = formatRupiah(ringkasan.subtotal);
    if (totalEl) totalEl.innerText = formatRupiah(ringkasan.totalAkhir);

    if (discountRowEl && discountEl && discountLabelEl) {
        if (ringkasan.promoCode && ringkasan.diskon > 0) {
            discountRowEl.hidden = false;
            discountLabelEl.innerText = `Potongan Diskon (${ringkasan.promoCode})`;
            discountEl.innerText = `- ${formatRupiah(ringkasan.diskon)}`;
        } else {
            discountRowEl.hidden = true;
            discountLabelEl.innerText = "Potongan Diskon";
            discountEl.innerText = "- Rp 0";
        }
    }

    if (promoInput && btnApply && btnRemove) {
        if (ringkasan.promoCode) {
            promoInput.value = ringkasan.promoCode;
            promoInput.disabled = true;
            btnApply.hidden = true;
            btnRemove.hidden = false;
        } else {
            promoInput.disabled = false;
            btnApply.hidden = false;
            btnRemove.hidden = true;
        }
    }
}

function terapkanKodePromo() {
    const promoInput = document.getElementById("promo-code-input");
    const feedback = document.getElementById("promo-feedback");
    if (!promoInput) return;

    const subtotal = hitungTotalKeranjang();
    const hasil = evaluasiKodePromo(promoInput.value, subtotal);

    if (hasil.valid) {
        kodePromoAktif = hasil.kode;
        if (feedback) {
            feedback.hidden = false;
            feedback.className = "promo-feedback promo-valid";
            feedback.innerText = hasil.pesan;
        }
        tampilkanToast(hasil.pesan, "#198754");
    } else {
        kodePromoAktif = null;
        if (feedback) {
            feedback.hidden = false;
            feedback.className = "promo-feedback promo-error";
            feedback.innerText = hasil.pesan;
        }
        tampilkanToast(hasil.pesan, "#dc3545");
    }

    updateCheckoutSummaryUI();
}

function hapusKodePromo() {
    kodePromoAktif = null;
    resetPromoInputUI();
    updateCheckoutSummaryUI();
    tampilkanToast("Kode promo dihapus.", "#333");
}

function openCheckoutModal() {
    if (keranjang.length === 0) {
        tampilkanToast("Keranjang masih kosong, pilih produk terlebih dahulu.", "#dc3545");
        return;
    }

    sinkronkanPromoDenganKeranjang();
    if (!kodePromoAktif) {
        resetPromoInputUI();
    }
    updateCheckoutSummaryUI();

    const sidebar = document.getElementById("cart-sidebar");
    if (sidebar) sidebar.classList.remove("open");

    const modal = document.getElementById("checkout-modal");
    if (modal) modal.classList.add("open");
}

function closeCheckoutModal() {
    const modal = document.getElementById("checkout-modal");
    if (modal) modal.classList.remove("open");
}

function openQrisModal(transaksi) {
    const modal = document.getElementById("qris-modal");
    const orderIdEl = document.getElementById("qris-order-id");
    const discountRowEl = document.getElementById("qris-discount-row");
    const promoCodeEl = document.getElementById("qris-promo-code");
    const discountAmountEl = document.getElementById("qris-discount-amount");
    const totalEl = document.getElementById("qris-total-amount");
    const qrImageEl = document.getElementById("qris-image");
    const qrWrapper = document.getElementById("qris-code-wrapper");
    const btnClose = document.getElementById("btn-close-qris");

    if (!modal || !transaksi) return;

    if (orderIdEl) orderIdEl.innerText = transaksi.orderId;
    if (discountRowEl && promoCodeEl && discountAmountEl) {
        if (transaksi.promoCode && transaksi.discountAmount > 0) {
            discountRowEl.hidden = false;
            promoCodeEl.innerText = transaksi.promoCode;
            discountAmountEl.innerText = `- ${formatRupiah(transaksi.discountAmount)}`;
        } else {
            discountRowEl.hidden = true;
        }
    }
    if (totalEl) totalEl.innerText = formatRupiah(transaksi.total);
    if (qrImageEl) {
        qrImageEl.src = transaksi.qrUrl;
        qrImageEl.onerror = function() {
            tampilkanToast("Gagal memuat gambar kode QRIS. Coba periksa koneksi internet.", "#dc3545");
        };
    }
    if (qrWrapper) qrWrapper.hidden = false;
    if (btnClose) btnClose.innerText = "Tutup";

    updateQrisStatusUI(transaksi.status || "pending", false);
    modal.classList.add("open");
}

function closeQrisModal() {
    const modal = document.getElementById("qris-modal");
    if (modal) modal.classList.remove("open");
}

function updateQrisStatusUI(transactionStatus, dariCekManual = false) {
    const statusBadge = document.getElementById("qris-status-badge");
    const feedbackBox = document.getElementById("qris-feedback-message");
    const qrWrapper = document.getElementById("qris-code-wrapper");
    const btnCheckStatus = document.getElementById("btn-check-status");
    const btnClose = document.getElementById("btn-close-qris");

    if (!statusBadge) return;

    const status = String(transactionStatus || "pending").toLowerCase();

    if (status === "settlement" || status === "capture") {
        statusBadge.className = "qris-status-badge status-success";
        statusBadge.innerHTML = `<i class="fa-solid fa-circle-check"></i><span id="qris-status-text">Pembayaran Berhasil</span>`;

        if (qrWrapper) qrWrapper.hidden = true;
        if (feedbackBox) {
            feedbackBox.hidden = false;
            feedbackBox.className = "qris-feedback-message feedback-success";
            feedbackBox.innerText = `Pembayaran untuk Order ID ${transaksiAktif?.orderId || ''} telah berhasil dikonfirmasi. Pesanan Anda segera diproses dan keranjang belanja telah dikosongkan.`;
        }
        if (btnCheckStatus) {
            btnCheckStatus.disabled = true;
            btnCheckStatus.hidden = true;
        }
        if (btnClose) btnClose.innerText = "Selesai";
        return;
    }

    if (["expire", "cancel", "deny", "failure"].includes(status)) {
        statusBadge.className = "qris-status-badge status-failed";
        statusBadge.innerHTML = `<i class="fa-solid fa-circle-xmark"></i><span id="qris-status-text">Kedaluwarsa / Gagal</span>`;

        if (qrWrapper) qrWrapper.hidden = true;
        if (feedbackBox) {
            feedbackBox.hidden = false;
            feedbackBox.className = "qris-feedback-message feedback-error";
            feedbackBox.innerText = `Transaksi berstatus "${status}". Silakan tutup jendela ini dan lakukan checkout ulang untuk membuat kode QRIS baru.`;
        }
        if (btnCheckStatus) {
            btnCheckStatus.disabled = true;
            btnCheckStatus.hidden = true;
        }
        if (btnClose) btnClose.innerText = "Tutup";
        return;
    }

    statusBadge.className = "qris-status-badge status-pending";
    statusBadge.innerHTML = `<i class="fa-solid fa-clock"></i><span id="qris-status-text">Menunggu Pembayaran</span>`;

    if (qrWrapper) qrWrapper.hidden = false;
    if (btnCheckStatus) {
        btnCheckStatus.hidden = false;
        btnCheckStatus.disabled = false;
        btnCheckStatus.innerHTML = `<i class="fa-solid fa-rotate"></i> Cek Status Pembayaran`;
    }

    if (feedbackBox) {
        if (dariCekManual) {
            feedbackBox.hidden = false;
            feedbackBox.className = "qris-feedback-message feedback-info";
            feedbackBox.innerText = "Pembayaran belum masuk (status: Menunggu Pembayaran). Silakan selesaikan scan QRIS lalu klik Cek Status Pembayaran lagi.";
        } else {
            feedbackBox.hidden = true;
            feedbackBox.innerText = "";
        }
    }
}

async function prosesOrder(event) {
    event.preventDefault();

    if (keranjang.length === 0) {
        tampilkanToast("Keranjang belanja masih kosong.", "#dc3545");
        return;
    }

    const nama = document.getElementById("buyer-name").value.trim();
    const email = document.getElementById("buyer-email").value.trim();
    const phone = document.getElementById("buyer-phone").value.trim();
    const alamat = document.getElementById("buyer-address").value.trim();
    const ringkasan = hitungRingkasanCheckout();

    const btnSubmit = document.querySelector(".btn-submit-order");
    const defaultBtnHTML = `<i class="fa-solid fa-qrcode"></i> Bayar dengan QRIS`;
    if (btnSubmit) {
        btnSubmit.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Membuat Kode QRIS...`;
        btnSubmit.disabled = true;
    }

    try {
        const response = await fetch('/api/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nama,
                email,
                phone,
                alamat,
                promoCode: ringkasan.promoCode || "",
                totalBelanja: ringkasan.totalAkhir,
                items: frame_cart_data_cleaner(keranjang)
            })
        });

        const result = await response.json();

        if (response.ok && result.qr_url && result.order_id) {
            transaksiAktif = {
                orderId: result.order_id,
                subtotal: result.subtotal || ringkasan.subtotal,
                discountAmount: result.discount_amount || 0,
                promoCode: result.promo_code || null,
                total: result.gross_amount || ringkasan.totalAkhir,
                qrUrl: result.qr_url,
                status: result.transaction_status || "pending"
            };
            closeCheckoutModal();
            openQrisModal(transaksiAktif);
        } else {
            tampilkanToast(result.message || "Gagal membuat transaksi QRIS.", "#dc3545");
        }
    } catch (error) {
        console.error(error);
        tampilkanToast("Terjadi kesalahan koneksi saat menghubungi server pembayaran.", "#dc3545");
    } finally {
        if (btnSubmit) {
            btnSubmit.innerHTML = defaultBtnHTML;
            btnSubmit.disabled = false;
        }
    }
}

async function cekStatusPembayaran() {
    if (!transaksiAktif?.orderId) return;

    const btnCheckStatus = document.getElementById("btn-check-status");
    const feedbackBox = document.getElementById("qris-feedback-message");

    if (btnCheckStatus) {
        btnCheckStatus.disabled = true;
        btnCheckStatus.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Memeriksa Status...`;
    }

    try {
        const response = await fetch(`/api/checkout?order_id=${encodeURIComponent(transaksiAktif.orderId)}`, {
            method: 'GET',
            headers: { Accept: 'application/json' }
        });

        const result = await response.json();

        if (!response.ok) {
            if (feedbackBox) {
                feedbackBox.hidden = false;
                feedbackBox.className = "qris-feedback-message feedback-error";
                feedbackBox.innerText = result.message || "Gagal memeriksa status pembayaran.";
            }
            if (btnCheckStatus) {
                btnCheckStatus.disabled = false;
                btnCheckStatus.innerHTML = `<i class="fa-solid fa-rotate"></i> Cek Status Pembayaran`;
            }
            return;
        }

        const statusBaru = result.transaction_status || "pending";
        transaksiAktif.status = statusBaru;
        updateQrisStatusUI(statusBaru, true);

        if (statusBaru === "settlement" || statusBaru === "capture") {
            kosongkanKeranjang();
            document.getElementById("form-order")?.reset();
            tampilkanToast("Pembayaran QRIS berhasil dikonfirmasi!", "#198754");
        }
    } catch (error) {
        console.error(error);
        if (feedbackBox) {
            feedbackBox.hidden = false;
            feedbackBox.className = "qris-feedback-message feedback-error";
            feedbackBox.innerText = "Gagal terhubung ke server saat memeriksa status pembayaran.";
        }
        if (btnCheckStatus) {
            btnCheckStatus.disabled = false;
            btnCheckStatus.innerHTML = `<i class="fa-solid fa-rotate"></i> Cek Status Pembayaran`;
        }
    }
}

// ==========================================
// 8. MODAL INFORMASI MERCHANT (KYC)
// ==========================================
const KONTEN_INFO_KYC = {
    syarat: {
        judul: "Syarat & Ketentuan BianconeriStore",
        isi: `
            <p>Dengan melakukan pemesanan melalui <strong>BianconeriStore</strong>, pembeli menyetujui ketentuan berikut:</p>
            <ul>
                <li>Seluruh produk yang ditampilkan merupakan barang <em>Ready Stock</em> dengan harga dalam mata uang Rupiah (IDR).</li>
                <li>Pembeli wajib mengisi nama lengkap, email aktif, nomor WhatsApp, dan alamat pengiriman secara akurat.</li>
                <li>Pembayaran diproses secara nontunai melalui <strong>QRIS (Midtrans)</strong> dan harus diselesaikan sebelum batas waktu transaksi kedaluwarsa.</li>
                <li>Pesanan yang telah terkonfirmasi lunas (<em>settlement</em>) akan diproses dan dikirim dalam 1–2 hari kerja.</li>
            </ul>
        `
    },
    pengembalian: {
        judul: "Kebijakan Pengembalian Barang",
        isi: `
            <p>BianconeriStore memberikan jaminan kepuasan pelanggan dengan ketentuan pengembalian barang berikut:</p>
            <ul>
                <li>Pengajuan pengembalian atau penukaran ukuran dapat dilakukan maksimal <strong>7 hari kalender</strong> setelah paket diterima.</li>
                <li>Wajib menyertakan <strong>video unboxing</strong> tanpa jeda sejak paket masih tersegel jika terdapat cacat produksi atau salah kirim item.</li>
                <li>Produk harus dalam kondisi baru, belum dicuci, belum dipakai beraktivitas, serta label/hangtag masih terpasang utuh.</li>
                <li>Hubungi layanan pelanggan melalui Email atau WhatsApp dengan menyertakan <strong>Order ID</strong> untuk proses verifikasi retur atau pengembalian dana.</li>
            </ul>
        `
    },
    privasi: {
        judul: "Keamanan Transaksi QRIS",
        isi: `
            <p>Setiap transaksi pembayaran di <strong>BianconeriStore</strong> diproses melalui sistem pembayaran terenkripsi <strong>Midtrans Core API</strong>:</p>
            <ul>
                <li>Data pembayaran QRIS diproses langsung oleh penyelenggara sistem pembayaran berizin Bank Indonesia.</li>
                <li>BianconeriStore tidak pernah meminta maupun menyimpan PIN, kata sandi, atau kredensial akun e-wallet/perbankan pembeli.</li>
                <li>Data kontak pembeli hanya digunakan untuk keperluan pengiriman pesanan, konfirmasi status pembayaran, dan layanan purna jual.</li>
            </ul>
        `
    }
};

function openInfoModal(jenis) {
    const konten = KONTEN_INFO_KYC[jenis];
    const modal = document.getElementById("info-modal");
    const titleEl = document.getElementById("info-modal-title");
    const bodyEl = document.getElementById("info-modal-body");

    if (!konten || !modal || !titleEl || !bodyEl) return;

    titleEl.innerText = konten.judul;
    bodyEl.innerHTML = konten.isi;
    modal.classList.add("open");
}

function closeInfoModal() {
    const modal = document.getElementById("info-modal");
    if (modal) modal.classList.remove("open");
}

// ==========================================
// 9. INISIALISASI HALAMAN
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    renderProduk();
    updateKeranjangUI();
    inisialisasiFilterDanSearch();

    const formOrder = document.getElementById("form-order");
    if (formOrder) {
        formOrder.addEventListener("submit", prosesOrder);
    }

    const promoInput = document.getElementById("promo-code-input");
    if (promoInput) {
        promoInput.addEventListener("keydown", function(e) {
            if (e.key === "Enter") {
                e.preventDefault();
                terapkanKodePromo();
            }
        });
    }

    ["checkout-modal", "qris-modal", "info-modal"].forEach(modalId => {
        const modalEl = document.getElementById(modalId);
        if (modalEl) {
            modalEl.addEventListener("click", function(e) {
                if (e.target === modalEl) {
                    modalEl.classList.remove("open");
                }
            });
        }
    });
});
