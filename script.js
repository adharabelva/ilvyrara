
// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("show");

    const isOpen = navMenu.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Menutup menu setelah diklik

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    });

});


// =========================
// ACTIVE NAVIGATION
// =========================

const sections = document.querySelectorAll("main section[id]");

function updateActiveMenu() {

    let currentSection = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveMenu);

updateActiveMenu();


// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    // Mencegah halaman reload
    event.preventDefault();

    // Mengambil data input
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );
    const ciri = document.getElementById("ciri").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    // Validasi nama
    if (nama.length < 3) {
        showMessage("Nama minimal 3 karakter.", false);
        return;
    }

    // Validasi email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage("Format email tidak valid.", false);
        return;
    }

    // Validasi jenis kelamin
    if (!gender) {
        showMessage("Silakan pilih jenis kelamin.", false);
        return;
    }

    // Validasi ciri khas
    if (ciri.length < 2) {
        showMessage("Ciri khas harus diisi.", false);
        return;
    }

    // Validasi pesan
    if (pesan.length < 5) {
        showMessage("Pesan minimal 5 karakter.", false);
        return;
    }

    // Menampilkan hasil validasi
    showMessage(
        "Terima kasih, " + nama +
        "! Formulir berhasil divalidasi.",
        true
    );

    console.log("Data Formulir:", {
        nama: nama,
        email: email,
        gender: gender.value,
        ciri: ciri,
        pesan: pesan
    });

});


// =========================
// MESSAGE NOTIFICATION
// =========================

function showMessage(message, success) {

    formMessage.textContent = message;

    formMessage.style.color = success
        ? "#167647"
        : "#dc2626";

}


// =========================
// RESET FORM
// =========================

contactForm.addEventListener("reset", function() {

    formMessage.textContent = "";

});
