document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');

    // Fungsi untuk mengganti halaman yang aktif
    function switchPage(targetId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });

        const targetPage = document.getElementById(targetId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
    }

    // Tambahkan event listener ke setiap link navigasi
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();

            // Hapus kelas 'active' dari semua link
            navLinks.forEach(l => l.classList.remove('active'));
            // Tambahkan kelas 'active' ke link yang diklik
            this.classList.add('active');

            // Dapatkan ID target dari atribut data-target
            const targetId = this.getAttribute('data-target');
            switchPage(targetId);
        });
    });
});