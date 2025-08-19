// ### Tugas – Function
// 1. Buat fungsi `tambah` yang menerima dua parameter angka dan mengembalikan hasil penjumlahan.
// 2. Buat fungsi `sapa` yang menerima parameter `nama` (string) dan mencetak salam tanpa mengembalikan nilai (gunakan `void`).
// 3. Buat fungsi `info` yang menerima parameter `nama` (string) dan parameter opsional `umur` (number).
//     - Jika `umur` ada → cetak “Halo {nama}, umur kamu {umur}”.
//     - Jika `umur` tidak ada → cetak “Halo {nama}”.
// 4. Panggil ketiga fungsi tersebut dengan contoh data.
// **Tujuan:** Melatih definisi fungsi dengan tipe parameter, tipe return, `void`, dan parameter opsional.
function penambahan(a, b) {
    var c = a + b;
    console.log("Hasil ".concat(a, " ditambah ").concat(b, " adalah ").concat(c));
    return c;
}
function greeting(a) {
    console.log("Hello " + a);
}
var user1 = "Ahmad";
function welcome(a, b) {
    if (b) {
        console.log("Hello ".concat(a, " Umur kamu ").concat(b));
    }
    else {
        console.log("Hello ".concat(a));
    }
}
// memanggil fungsi dengan contoh data
penambahan(5, 6);
greeting(user1);
welcome("Ahmad", 32);
welcome("Saiful");
console.log("===== Jeda hasil ======"); //hanya untuk memudahkan readability
// memanggil fungsi dengan satu perintah
function semuaContoh() {
    penambahan(5, 6);
    greeting(user1);
    welcome("Ahmad", 32);
    welcome("Saiful");
}
semuaContoh();
