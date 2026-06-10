// ================================
// PENDAFTARAN - ANIMASI DEBU
// ================================
document.addEventListener('DOMContentLoaded', function() {
    const formDaftar = document.getElementById('formDaftar');
    if (!formDaftar) return;

    formDaftar.addEventListener('submit', function(e) {
        e.preventDefault();
        const nama = document.getElementById('nama').value;
        const kelas = document.getElementById('kelas').value;

        if (!nama || !kelas) return;

        // Simpan data individual
        localStorage.setItem('namaPendaftar', nama);
        localStorage.setItem('kelasPendaftar', kelas);

        // Simpan ke array pendaftar
        simpanKeDaftar(nama, kelas);

        // Tampilkan modal
        const modal = document.getElementById('modalSelamat');
        modal.classList.add('active');

        // Mulai animasi ganti kalimat dengan debu
        mulaiAnimasiDebu();
    });
});

function simpanKeDaftar(nama, kelas) {
    // Ambil data pendaftar yang sudah ada
    let daftarPendaftar = JSON.parse(localStorage.getItem('daftarPendaftar')) || [];

    // Cek apakah nama sudah pernah daftar
    const sudahAda = daftarPendaftar.find(p => p.nama.toLowerCase() === nama.toLowerCase() && p.kelas === kelas);
    if (sudahAda) return;

    // Tambah pendaftar baru
    daftarPendaftar.push({
        nama: nama,
        kelas: kelas,
        tanggal: new Date().toLocaleString('id-ID')
    });

    localStorage.setItem('daftarPendaftar', JSON.stringify(daftarPendaftar));
}

function mulaiAnimasiDebu() {
    const teksSelamat = document.getElementById('teksSelamat');

    const kalimat1 = 'SELAMAT ANDA TERDAFTAR DI EXSCHOOL PRAMUKA AMBALAN KARTADEWA';
    const kalimat2 = 'JANGAN LUPA ANDA LIHAT UNTUK ISI ISINYA, DIMULAI DARI VISI MISI, PROKER, PERATURANNYA, DAN BPH';

    teksSelamat.textContent = kalimat1;
    teksSelamat.classList.add('debu-masuk');
    buatPartikelDebu(50, 'masuk');

    setTimeout(() => {
        teksSelamat.classList.remove('debu-masuk');
        teksSelamat.classList.add('debu-keluar');
        buatPartikelDebu(80, 'keluar');

        setTimeout(() => {
            teksSelamat.textContent = kalimat2;
            teksSelamat.classList.remove('debu-keluar');
            teksSelamat.classList.add('debu-masuk');
            buatPartikelDebu(80, 'masuk');

            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 3000);
        }, 1500);
    }, 3000);
}

function buatPartikelDebu(jumlah, tipe) {
    const particles = document.querySelector('.particles');
    if (!particles) return;
    particles.innerHTML = '';

    for (let i = 0; i < jumlah; i++) {
        const partikel = document.createElement('div');
        partikel.className = 'debu-partikel';

        const offsetX = (Math.random() - 0.5) * 600;
        const offsetY = (Math.random() - 0.5) * 300;

        partikel.style.left = '50%';
        partikel.style.top = '50%';
        partikel.style.setProperty('--tx', offsetX + 'px');
        partikel.style.setProperty('--ty', offsetY + 'px');

        const size = 4 + Math.random() * 12;
        partikel.style.width = size + 'px';
        partikel.style.height = size + 'px';

        const colors = ['#D4A574', '#E8C896', '#E8D5B7', '#8B5A2B', '#C8956D'];
        partikel.style.background = colors[Math.floor(Math.random() * colors.length)];

        const delay = Math.random() * 0.5;
        const duration = 0.8 + Math.random() * 0.7;

        if (tipe === 'keluar') {
            partikel.style.animation = `partikelKeluar ${duration}s ease-out ${delay}s forwards`;
        } else {
            partikel.style.animation = `partikelKeluar ${duration}s ease-out ${delay}s forwards`;
        }

        particles.appendChild(partikel);
    }
}

// ================================
// LOGIN BPH
// ================================
document.addEventListener('DOMContentLoaded', function() {
    const formLogin = document.getElementById('formLoginBPH');
    if (!formLogin) return;

    // Cek apakah sudah login
    if (sessionStorage.getItem('bphLoggedIn') === 'true') {
        window.location.href = 'data-pendaftar.html';
        return;
    }

    formLogin.addEventListener('submit', function(e) {
        e.preventDefault();
        const password = document.getElementById('passwordBPH').value;
        const errorMsg = document.getElementById('errorLogin');

        if (password === 'Al4al4_4') {
            sessionStorage.setItem('bphLoggedIn', 'true');
            errorMsg.style.display = 'none';
            const btn = document.querySelector('.btn-daftar');
            if (btn) {
                btn.innerHTML = '<span class="btn-text">BERHASIL! Mengarahkan...</span>';
                btn.style.background = 'linear-gradient(135deg, #5C3A1E, #8B5A2B)';
            }
            setTimeout(() => {
                window.location.href = 'data-pendaftar.html';
            }, 800);
        } else {
            errorMsg.style.display = 'block';
            errorMsg.textContent = '✦ Password salah! Silakan coba lagi.';
            const input = document.getElementById('passwordBPH');
            input.value = '';
            input.focus();
            input.style.borderColor = '#a33';
            input.style.animation = 'shake 0.5s';
            setTimeout(() => {
                input.style.borderColor = '';
                input.style.animation = '';
            }, 500);
        }
    });
});

// ================================
// TOGGLE PASSWORD VISIBILITY
// ================================
let passwordVisible = false;

function togglePasswordVisibility() {
    const input = document.getElementById('passwordBPH');
    const btn = document.getElementById('togglePassword');
    const eyeIcon = document.getElementById('eyeIcon');
    const eyeText = document.getElementById('eyeText');

    if (!input || !btn) return;

    passwordVisible = !passwordVisible;

    if (passwordVisible) {
        input.type = 'text';
        btn.classList.add('active');
        eyeIcon.textContent = '🙈';
        eyeText.textContent = 'Sembunyi';
    } else {
        input.type = 'password';
        btn.classList.remove('active');
        eyeIcon.textContent = '👁️';
        eyeText.textContent = 'Lihat';
    }
}
