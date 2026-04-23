const judul = document.getElementById("judul");
const tombol = document.getElementById("tombol");

tombol.addEventListener("click", function() {
    judul.innerHTML = "Wihh! Mantap Berhasil Dong";
    
    judul.style.color = "pink";
});