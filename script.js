
// Efek saat halaman selesai dimuat
window.addEventListener("load", function() {
    console.log("Portfolio Nail Siahaan berhasil dibuka!");
});

// Efek tombol Tentang Saya
const tombol = document.querySelector(".btn");

tombol.addEventListener("click", function() {
    document.querySelector("#about").scrollIntoView({
        behavior: "smooth"
    });
});

// Animasi saat halaman di-scroll
window.addEventListener("scroll", function() {

    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(function(element) {

        const posisi = element.getBoundingClientRect().top;
        const tinggiLayar = window.innerHeight;

        if (posisi < tinggiLayar - 100) {
            element.classList.add("active");
        }

    });

});