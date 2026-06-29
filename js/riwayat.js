// ======================================
// RIWAYAT ABSENSI
// ======================================

const daftarRiwayat = document.getElementById("daftarRiwayat");

tampilkanRiwayat();

function tampilkanRiwayat() {

    daftarRiwayat.innerHTML = "";

    let adaData = false;

    for (let i = 0; i < localStorage.length; i++) {

        let key = localStorage.key(i);

        // hanya membaca data absensi
        if (key.startsWith("absensi_")) {

            adaData = true;

            let data = JSON.parse(localStorage.getItem(key));

            let bagian = key.split("_");

            let kelas = bagian[1];

            let tanggal = bagian[2];

            // ===============================
// Menghitung Status Absensi
// ===============================

let hadir = 0;
let izin = 0;
let sakit = 0;
let alfa = 0;

data.forEach(function(item){

    switch(item.status){

        case "Hadir":
            hadir++;
            break;

        case "Izin":
            izin++;
            break;

        case "Sakit":
            sakit++;
            break;

        case "Alfa":
            alfa++;
            break;

        default:
            alfa++;
            break;

    }

});

            
            let card = document.createElement("div");

            card.className = "itemRiwayat";

            card.innerHTML = `

                <h3>${kelas}</h3>

                <p><strong>Tanggal :</strong> ${tanggal}</p>

                <p>Total Siswa : ${data.length}</p>

                <p style="color:green;">
                🟢 Hadir : ${hadir}
                </p>

                <p style="color:#d97706;">
                🟡 Izin : ${izin}
                </p>

                <p style="color:#2563eb;">
                🔵 Sakit : ${sakit}
                </p>

                <p style="color:red;">
                🔴 Alfa : ${alfa}
                </p>
                <button onclick="detailRiwayat('${key}')">

                    Lihat Detail

                </button>

                <button class="danger"

                    onclick="hapusRiwayat('${key}')">

                    Hapus

                </button>

            `;

            daftarRiwayat.appendChild(card);

        }

    }

    if(!adaData){

        daftarRiwayat.innerHTML =

        `
        <div class="itemRiwayat">

        <h3>

        Belum ada data absensi

        </h3>

        <p>

        Silakan lakukan absensi terlebih dahulu.

        </p>

        </div>
        `;

    }

}

// ======================================
// DETAIL RIWAYAT
// ======================================

// ======================================
// DETAIL RIWAYAT
// ======================================

function detailRiwayat(key){

    localStorage.setItem("detailKey", key);

    window.location.href = "detail.html";

}

// ======================================
// HAPUS RIWAYAT
// ======================================

function hapusRiwayat(key){

    let konfirmasi = confirm(
        "Yakin ingin menghapus riwayat ini?"
    );

    if(!konfirmasi){

        return;

    }

    localStorage.removeItem(key);

    tampilkanRiwayat();

}



// ======================================
// CARI RIWAYAT
// ======================================

function cariRiwayat(){

    let keyword = document
    .getElementById("cariRiwayat")
    .value
    .toLowerCase();

    let item = document.querySelectorAll(".itemRiwayat");

    for(let i=0;i<item.length;i++){

        let isi = item[i].innerText.toLowerCase();

        if(isi.includes(keyword)){

            item[i].style.display = "block";

        }else{

            item[i].style.display = "none";

        }

    }

}



// ======================================
// KEMBALI KE DASHBOARD
// ======================================

function kembali(){

    window.location.href = "dashboard.html";

}

// ======================================
// EXPORT CSV
// ======================================

function exportCSV(){

    let csv = "Kelas,Tanggal,Nama,Status\n";

    let adaData = false;

    for(let i = 0; i < localStorage.length; i++){

        let key = localStorage.key(i);

        if(key.startsWith("absensi_")){

            adaData = true;

            let bagian = key.split("_");

            let kelas = bagian[1];

            let tanggal = bagian[2];

            let data = JSON.parse(localStorage.getItem(key));

            data.forEach(function(item){

                csv += `"${kelas}","${tanggal}","${item.nama}","${item.status}"\n`;

            });

        }

    }

    if(!adaData){

        alert("Belum ada data absensi.");

        return;

    }

    let blob = new Blob([csv], {

        type:"text/csv;charset=utf-8;"

    });

    let url = URL.createObjectURL(blob);

    let link = document.createElement("a");

    link.href = url;

    link.download = "Riwayat_Absensi.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

}