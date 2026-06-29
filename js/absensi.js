// ===============================
// Mengambil data dari Local Storage
// ===============================

const kelas = localStorage.getItem("kelas");

if (kelas == null) {

    window.location.href = "dashboard.html";

}

// ===============================
// Menampilkan Nama Kelas
// ===============================

document.getElementById("judulKelas").innerHTML =
"ABSENSI " + kelas;


// ===============================
// Menampilkan Tanggal Otomatis
// ===============================

const sekarang = new Date();

const bulan = [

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

document.getElementById("tanggal").innerHTML =

sekarang.getDate()+" "+
bulan[sekarang.getMonth()]+" "+
sekarang.getFullYear();


// ===============================
// Mengambil daftar siswa
// ===============================

const daftar = dataSiswa[kelas];

const tempat = document.getElementById("daftarSiswa");


// ===============================
// Membuat daftar siswa
// ===============================

function tampilkanSiswa(){

    tempat.innerHTML="";

    for(let i=0;i<daftar.length;i++){

        let huruf = daftar[i].charAt(0).toUpperCase();

        tempat.innerHTML += `

        <div class="siswa">

            <div class="infoSiswa">

                <div class="avatar">

                    ${huruf}

                </div>

                <div>

                    <strong class="namaSiswa">

                        ${daftar[i]}

                    </strong>

                    <br>

                    <span class="status tidak">

                        Belum Dipilih

                    </span>

                </div>

            </div>

            <div class="pilihanStatus">

                <label>

                    <input
                    type="radio"
                    name="status${i}"
                    value="Hadir"
                    onchange="hitung()">

                    H

                </label>

                <label>

                    <input
                    type="radio"
                    name="status${i}"
                    value="Izin"
                    onchange="hitung()">

                    I

                </label>

                <label>

                    <input
                    type="radio"
                    name="status${i}"
                    value="Sakit"
                    onchange="hitung()">

                    S

                </label>

                <label>

                    <input
                    type="radio"
                    name="status${i}"
                    value="Alfa"
                    onchange="hitung()">

                    A

                </label>

            </div>

        </div>

        `;

    }

    document.getElementById("totalSiswa").innerHTML = daftar.length;

    hitung();


}


tampilkanSiswa();


// ===============================
// Menghitung Hadir
// ===============================

// ===============================
// Menghitung Hadir
// ===============================

function hitung(){

    let hadir = 0;
    let izin = 0;
    let sakit = 0;
    let alfa = 0;

    let status = document.querySelectorAll(".status");

    for(let i=0;i<daftar.length;i++){

        let radio = document.getElementsByName("status"+i);

        let pilihan = "";

        for(let j=0;j<radio.length;j++){

            if(radio[j].checked){

                pilihan = radio[j].value;

            }

        }

        if(pilihan=="Hadir"){

            hadir++;

            status[i].innerHTML="🟢 Hadir";

            status[i].className="status hadir";

        }

        else if(pilihan=="Izin"){

            izin++;

            status[i].innerHTML="🟡 Izin";

            status[i].className="status izin";

        }

        else if(pilihan=="Sakit"){

            sakit++;

            status[i].innerHTML="🔵 Sakit";

            status[i].className="status sakit";

        }

        else if(pilihan=="Alfa"){

            alfa++;

            status[i].innerHTML="🔴 Alfa";

            status[i].className="status alfa";

        }

        else{

            status[i].innerHTML="Belum Dipilih";

            status[i].className="status tidak";

        }

    }

    document.getElementById("hadir").innerHTML = hadir;

    document.getElementById("izin").innerHTML = izin;

    document.getElementById("sakit").innerHTML = sakit;

    document.getElementById("alfa").innerHTML = alfa;

    let persen = 0;

    if(daftar.length>0){

        persen = (hadir/daftar.length)*100;

    }

    document.getElementById("progressBar").style.width = persen+"%";

    document.getElementById("persentase").innerHTML =
    persen.toFixed(0)+"%";

}



// ===============================
// Hadir Semua
// ===============================

function hadirSemua(){

    for(let i=0;i<daftar.length;i++){

        let radio = document.getElementsByName("status"+i);

        for(let j=0;j<radio.length;j++){

            if(radio[j].value=="Hadir"){

                radio[j].checked=true;

            }

        }

    }

    hitung();

}


// ===============================
// Reset Pilihan
// ===============================

function resetPilihan(){

    for(let i=0;i<daftar.length;i++){

        let radio = document.getElementsByName("status"+i);

        for(let j=0;j<radio.length;j++){

            radio[j].checked=false;

        }

    }

    hitung();

}



// ===============================
// Cari Nama
// ===============================

function cariSiswa(){

    let keyword = document
    .getElementById("cari")
    .value
    .toLowerCase();

    let siswa = document.querySelectorAll(".siswa");

    let nama = document.querySelectorAll(".namaSiswa");

    for(let i=0;i<siswa.length;i++){

        if(nama[i].innerHTML.toLowerCase().includes(keyword)){

            siswa[i].style.display="flex";

        }else{

            siswa[i].style.display="none";

        }

    }

}



// ===============================
// Simpan Absensi
// ===============================

function simpanAbsensi(){

    let hasil = [];

    for(let i=0;i<daftar.length;i++){

        let radio = document.getElementsByName("status"+i);

        let pilihan = "Belum Dipilih";

        for(let j=0;j<radio.length;j++){

            if(radio[j].checked){

                pilihan = radio[j].value;

            }

        }

        hasil.push({

            nama: daftar[i],

            status: pilihan

        });

    }

    const tahun = sekarang.getFullYear();

    const bulan = String(sekarang.getMonth()+1).padStart(2,"0");

    const tanggal = String(sekarang.getDate()).padStart(2,"0");

    const tanggalLengkap = tahun+"-"+bulan+"-"+tanggal;

    let key = "absensi_"+kelas+"_"+tanggalLengkap;

    localStorage.setItem(

        key,

        JSON.stringify(hasil)

    );

    alert("Absensi berhasil disimpan!");

    window.location.href="dashboard.html";

}