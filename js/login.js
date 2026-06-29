function login(){

    let nama=document.getElementById("nama").value.trim();

    let password=document.getElementById("password").value;

    if(nama==""){

        alert("Nama guru harus diisi!");

        return;

    }

    if(password!="12345"){

        alert("Password salah!");

        return;

    }

    localStorage.setItem("guru",nama);

    window.location.href="dashboard.html";

}