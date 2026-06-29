const key = localStorage.getItem("detailKey");

const data = JSON.parse(localStorage.getItem(key));

const info = document.getElementById("info");

const tbody = document.getElementById("isiDetail");

if(!data){

    alert("Data tidak ditemukan");

    window.location.href="riwayat.html";

}

let bagian = key.split("_");

info.innerHTML =

"Kelas : <b>"+bagian[1]+"</b> | Tanggal : <b>"+bagian[2]+"</b>";

tbody.innerHTML="";

data.forEach(function(item,index){

let warna="";

if(item.status=="Hadir"){

warna="🟢";

}

else if(item.status=="Izin"){

warna="🟡";

}

else if(item.status=="Sakit"){

warna="🔵";

}

else{

warna="🔴";

}

tbody.innerHTML += `

<tr>

<td>${index+1}</td>

<td>${item.nama}</td>

<td>${warna} ${item.status}</td>

</tr>

`;

});