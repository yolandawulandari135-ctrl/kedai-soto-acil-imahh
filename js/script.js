const hamburger = document.getElementById("hamburger");
const menuNavigasi = document.getElementById("menu");

if (hamburger && menuNavigasi) {
    hamburger.addEventListener("click", function () {
        menuNavigasi.classList.toggle("tampil");
        const sedangTerbuka = menuNavigasi.classList.contains("tampil");
        hamburger.setAttribute("aria-expanded", sedangTerbuka);
        hamburger.textContent = sedangTerbuka ? "✕" : "☰";
    });
}

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

const formPesan = document.getElementById("formPesan");

if (formPesan) {
    const menu = document.getElementById("pilihMenu");
    const jumlah = document.getElementById("jumlah");
    const total = document.getElementById("total");
    const error = document.getElementById("pesanError");

    function hitungTotal() {
        const harga = parseInt(menu.value, 10) || 0;
        const qty = parseInt(jumlah.value, 10) || 0;
        const hasil = harga * qty;
        total.textContent = formatRupiah(hasil);
        return hasil;
    }

    menu.addEventListener("change", hitungTotal);
    jumlah.addEventListener("input", hitungTotal);
    formPesan.addEventListener("reset", function () {
        setTimeout(function () {
            total.textContent = "Rp0";
            error.textContent = "";
            document.getElementById("ringkasan").style.display = "none";
        }, 0);
    });

    formPesan.addEventListener("submit", function (event) {
        event.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const wa = document.getElementById("telepon").value.trim();
        const alamat = document.getElementById("alamat").value.trim();
        const email = document.getElementById("email").value.trim();
        const tanggal = document.getElementById("tanggal").value;
        const pembayaran = document.querySelector('input[name="pembayaran"]:checked');
        const tambahan = Array.from(
            document.querySelectorAll('input[name="tambahan"]:checked')
        ).map(item => item.value);
        const catatan = document.getElementById("catatan").value.trim();

        if (nama.length < 3) {
            error.textContent = "Nama minimal 3 huruf.";
            return;
        }
        if (!/^08[0-9]{8,11}$/.test(wa)) {
            error.textContent = "Nomor WhatsApp harus diawali 08 dan berisi 10–13 angka.";
            return;
        }
        if (!menu.value || !jumlah.value || Number(jumlah.value) < 1) {
            error.textContent = "Silakan pilih menu dan jumlah pesanan minimal 1.";
            return;
        }
        if (!tanggal) {
            error.textContent = "Silakan pilih tanggal pengantaran.";
            return;
        }
        if (!pembayaran) {
            error.textContent = "Silakan pilih metode pembayaran.";
            return;
        }

        error.textContent = "";
        const harga = parseInt(menu.value, 10);
        const qty = parseInt(jumlah.value, 10);
        const subtotal = hitungTotal();
        const namaMenu = menu.options[menu.selectedIndex].text.split(" - ")[0];

        const ringkasan = document.getElementById("ringkasan");
        ringkasan.innerHTML =
            "<h3>Terima kasih, " + nama + "!</h3>" +
            "<p>Pesanan: " + qty + " x " + namaMenu + "</p>" +
            "<p>Total bayar: <strong>" + formatRupiah(subtotal) + "</strong></p>" +
            "<p>Alamat pengantaran: " + alamat + "</p>" +
            "<p>Konfirmasi pesanan akan dikirim melalui WhatsApp " + wa + ".</p>";
        ringkasan.style.display = "block";

        // Kirim detail pesanan ke WhatsApp kedai
        const nomorKedai = "6285652200751";
        const isiPesan =
            "Halo Kedai Soto Acil Imah!%0A%0A" +
            "PESANAN BARU%0A" +
            "Nama: " + nama + "%0A" +
            "WhatsApp: " + wa + "%0A" +
            "Email: " + email + "%0A" +
            "Alamat: " + alamat + "%0A" +
            "Menu: " + namaMenu + "%0A" +
            "Harga: " + formatRupiah(harga) + "%0A" +
            "Jumlah: " + qty + "%0A" +
            "Total: " + formatRupiah(subtotal) + "%0A" +
            "Tanggal antar: " + tanggal + "%0A" +
            "Pembayaran: " + pembayaran.value + "%0A" +
            "Tambahan: " + (tambahan.length ? tambahan.join(", ") : "Tidak ada") + "%0A" +
            "Catatan: " + (catatan || "Tidak ada");
        window.open("https://wa.me/" + nomorKedai + "?text=" + encodeURIComponent(isiPesan), "_blank");
    });
    hitungTotal();
}

const formKontak = document.getElementById("formKontak");
if (formKontak) {
    formKontak.addEventListener("submit", function (event) {
        event.preventDefault();
        const nama = document.getElementById("namaKontak").value.trim();
        const pesan = document.getElementById("saran").value.trim();
        const errorKontak = document.getElementById("kontakError");

        if (nama.length < 3) {
            errorKontak.textContent = "Nama minimal 3 huruf.";
            return;
        }
        if (pesan.length < 10) {
            errorKontak.textContent = "Kritik dan saran minimal 10 karakter.";
            return;
        }
        errorKontak.textContent = "Terima kasih! Masukan Anda berhasil diperiksa.";
        errorKontak.style.color = "green";
        formKontak.reset();
    });
}

const tombolKeAtas = document.getElementById("keAtas");
if (tombolKeAtas) {
    window.addEventListener("scroll", function () {
        tombolKeAtas.style.display = window.scrollY > 300 ? "block" : "none";
    });
    tombolKeAtas.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
