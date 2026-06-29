// Mengecek apakah guru sudah login
let guru = localStorage.getItem("guru");

if(guru==null){

window.location.href="index.html";

}

// Menampilkan nama guru
document.getElementById("guru").innerHTML =
"Halo, "+guru;

// Hari otomatis
const hariNama=[
"Minggu",
"Senin",
"Selasa",
"Rabu",
"Kamis",
"Jumat",
"Sabtu"
];

// Bulan otomatis
const bulanNama=[
"Januari",
"Februari",
"Maret",
"April",
"Mei",
"Juni",
"Juli",
"Agustus",
"September",
"Oktober",
"November",
"Desember"
];

let sekarang=new Date();

document.getElementById("hari").innerHTML=
hariNama[sekarang.getDay()];

document.getElementById("tanggal").innerHTML=

sekarang.getDate()+" "+bulanNama[sekarang.getMonth()]+" "+sekarang.getFullYear();

// Tombol mulai absensi
function mulaiAbsensi(){

let kelas=
document.getElementById("kelas").value;

localStorage.setItem("kelas",kelas);

window.location.href="absensi.html";

}

// Tombol riwayat
function riwayat(){

window.location.href="riwayat.html";

}

// Tombol reset
function resetData(){

let konfirmasi = confirm("Yakin ingin menghapus semua data absensi?");

if(konfirmasi){

    for(let i = localStorage.length - 1; i >= 0; i--){

        let key = localStorage.key(i);

        if(key.startsWith("absensi_")){

            localStorage.removeItem(key);

        }

    }

    alert("Semua data absensi berhasil dihapus.");

}

}