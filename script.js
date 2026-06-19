document.addEventListener("DOMContentLoaded", function () {

    // --- 1. FITUR INTERAKTIF KERANJANG BELANJA ---
    // Hitung total kuantitas dari item riil yang ada di localStorage
    function hitungTotalKuantitas() {
        let listKeranjang = localStorage.getItem("cartItems") ? JSON.parse(localStorage.getItem("cartItems")) : [];
        return listKeranjang.reduce((total, item) => total + item.jumlah, 0);
    }

    let jumlahKeranjang = hitungTotalKuantitas();
    
    // Mencari badge angka di tulisan "Keranjang" pada header
    const badgeKeranjang = document.getElementById("cart-count");
    
    // Mencari semua tombol "Tambah ke Keranjang"
    const tombolTambah = document.querySelectorAll(".btn-add-cart, button, a");

    function updateTampilanKeranjang() {
        jumlahKeranjang = hitungTotalKuantitas(); // Ambil data paling update
        if (badgeKeranjang) {
            badgeKeranjang.textContent = jumlahKeranjang;
            if (jumlahKeranjang > 0) {
                badgeKeranjang.style.display = "inline-block"; 
                badgeKeranjang.classList.remove("d-none");
            } else {
                badgeKeranjang.style.display = "none";
                badgeKeranjang.classList.add("d-none");
            }
        }
    }

    // Jalankan saat halaman pertama kali dimuat
    updateTampilanKeranjang();

    // Jalankan fungsi ketika tombol diklik
    tombolTambah.forEach(tombol => {
        if (tombol.textContent.includes("Tambah") || tombol.classList.contains("btn-add-cart")) {
            
            tombol.addEventListener("click", function(e) {
                if (tombol.id === "btn-ke-keranjang" || tombol.getAttribute("href") === "keranjang.html") {
                    return; 
                }

                e.preventDefault(); 
                e.stopPropagation(); 

                const card = tombol.closest('.card') || tombol.closest('div[class*="card"]') || tombol.parentElement.parentElement;
                const imgSepatu = card ? card.querySelector("img") : null;
                
                if (imgSepatu && badgeKeranjang) {
                    const posisiSepatu = imgSepatu.getBoundingClientRect();
                    const posisiKeranjang = badgeKeranjang.getBoundingClientRect();

                    // Membuat tiruan gambar terbang menuju badge di teks Header
                    const cloneSepatu = document.createElement("img");
                    cloneSepatu.src = imgSepatu.src;
                    cloneSepatu.classList.add("flying-shoe");
                    
                    cloneSepatu.style.position = "fixed";
                    cloneSepatu.style.left = `${posisiSepatu.left}px`;
                    cloneSepatu.style.top = `${posisiSepatu.top}px`;
                    cloneSepatu.style.width = `${posisiSepatu.width}px`;
                    cloneSepatu.style.height = `${posisiSepatu.height}px`;
                    cloneSepatu.style.zIndex = "9999";
                    cloneSepatu.style.transition = "all 0.8s ease-in-out";
                    cloneSepatu.style.borderRadius = "50%";

                    document.body.appendChild(cloneSepatu);

                    // Efek meluncur langsung tepat ke badge teks "Keranjang" di header atas
                    setTimeout(() => {
                        cloneSepatu.style.left = `${posisiKeranjang.left}px`;
                        cloneSepatu.style.top = `${posisiKeranjang.top}px`;
                        cloneSepatu.style.width = "20px";
                        cloneSepatu.style.height = "20px";
                        cloneSepatu.style.opacity = "0";
                    }, 50);

                    setTimeout(() => {
                        cloneSepatu.remove();
                        tambahAngkaKeranjang(card);
                    }, 850);

                } else {
                    tambahAngkaKeranjang(card);
                }
            });
        }
    });

    function tambahAngkaKeranjang(card) {
        // Mengambil data detail produk dari card HTML
        const namaProduk = card && card.querySelector("h5, .card-title, p[class*='title']") ? 
            (card.querySelector(".card-title") || card.querySelector("h5")).textContent.trim() : "Sepatu Pilihan";
            
        const gambarProduk = card && card.querySelector("img") ? card.querySelector("img").src : "";
        
        // Ambil harga dari teks HTML, hapus titik/Rp lalu jadikan angka (Default Rp 3.240.000 jika tak deteksi)
        const elemenHarga = card.querySelector(".text-danger, span, p");
        let hargaProduk = 3240000; 

        // Masukkan data ke array localStorage
        let listKeranjang = localStorage.getItem("cartItems") ? JSON.parse(localStorage.getItem("cartItems")) : [];
        const produkSama = listKeranjang.find(item => item.nama === namaProduk);

        if (produkSama) {
            produkSama.jumlah++;
        } else {
            listKeranjang.push({
                nama: namaProduk,
                gambar: gambarProduk,
                jumlah: 1
            });
        }

        localStorage.setItem("cartItems", JSON.stringify(listKeranjang));
        
        // Update tampilan badge angka di header secara real-time
        updateTampilanKeranjang();

        alert(`${namaProduk} berhasil masuk ke keranjang!`);
    }

    // --- 1B. FITUR KLIK PRODUK PINDAH KE HALAMAN DETAIL ---
    const semuaTombolAdd = document.querySelectorAll(".btn-add-cart, button");
    semuaTombolAdd.forEach(tombol => {
        if (tombol.textContent.includes("Tambah")) {
            const card = tombol.closest('.card') || tombol.closest('div[class*="card"]') || tombol.parentElement;
            if (card) {
                card.style.cursor = "pointer";
                card.addEventListener("click", function (e) {
                    if (e.target !== tombol && !tombol.contains(e.target)) {
                        const namaProduk = card.querySelector(".card-title") || card.querySelector("h5") ? 
                            encodeURIComponent((card.querySelector(".card-title") || card.querySelector("h5")).textContent.trim()) : "sepatu";
                        window.location.href = `detail-produk.html?produk=${namaProduk}`;
                    }
                });
            }
        }
    });
});