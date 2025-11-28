// ================= CRUD ==================

let data = [];
let editIndex;

function renderTable() {
  const tb = document.getElementById("tabelBody");
  if (!tb) return; // jika bukan halaman pasien

  tb.innerHTML = "";

  data.forEach((item, i) => {
    tb.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${item.nama}</td>
        <td>${item.hasil}</td>
        <td>
          <button class="edit" onclick="openEdit(${i})">Edit</button>
          <button class="delete" onclick="hapusData(${i})">Hapus</button>
        </td>
      </tr>
    `;
  });
}

document.addEventListener("submit", function (e) {
  if (e.target.id === "formData") {
    e.preventDefault();
    let nama = document.getElementById("nama").value;
    let hasil = document.getElementById("hasil").value;

    data.push({ nama, hasil });
    renderTable();
    e.target.reset();
  }
});

function hapusData(i) {
  data.splice(i, 1);
  renderTable();
}

function openEdit(i) {
  editIndex = i;
  document.getElementById("editNama").value = data[i].nama;
  document.getElementById("editHasil").value = data[i].hasil;

  document.getElementById("modalEdit").style.display = "block";
}

document.getElementById("btnUpdate").onclick = function () {
  data[editIndex].nama = document.getElementById("editNama").value;
  data[editIndex].hasil = document.getElementById("editHasil").value;

  renderTable();
  document.getElementById("modalEdit").style.display = "none";
};

document.querySelector(".close").onclick = function () {
  document.getElementById("modalEdit").style.display = "none";
};



// ================== NAVIGATION ==================

const pageTitle = document.getElementById("pageTitle");
const pageContent = document.getElementById("pageContent");

function setActive(id) {
  document.querySelectorAll(".menu li").forEach(li => li.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// SIMPAN HALAMAN PASIEN (CRUD)
const pasienPage = pageContent.innerHTML;


// ================== HALAMAN TEMPLATE (Bahasa Indonesia) ==================

// —— HALAMAN JADWAL ——
const jadwalPage = `
  <div class="card full">
    <h2>Jadwal Dokter & Pasien</h2>
    <table>
      <tr><th>Nama Dokter</th><th>Poli</th><th>Waktu</th></tr>
      <tr><td>Dr. Andi</td><td>Umum</td><td>09.00  12.00</td></tr>
      <tr><td>Dr. Rina</td><td>Anak</td><td>12.00 15.00</td></tr>
      <tr><td>Dr. Sinta</td><td>Gigi</td><td>15.00  18.00</td></tr>
    </table>
  </div>
`;


// —— HALAMAN PEGAWAI ——
const pegawaiPage = `
  <div class="card full">
    <h2>Daftar Pegawai Klinik</h2>
    <ul class="listBasic">
      <li>• Suster Maya  Perawat</li>
      <li>• Budi  Administrasi</li>
      <li>• Riko Laboratorium</li>
      <li>• Intan Kasir</li>
    </ul>
  </div>
`;


// —— HALAMAN KUNJUNGAN ——
const kunjunganPage = `
  <div class="card full">
    <h2>Riwayat Kunjungan Pasien</h2>
    <table>
      <tr><th>Tanggal</th><th>Dokter</th><th>Keperluan</th></tr>
      <tr><td>20 Jan 2024</td><td>Dr. Andi</td><td>Pemeriksaan Umum</td></tr>
      <tr><td>02 Feb 2024</td><td>Dr. Rina</td><td>Pemeriksaan Anak</td></tr>
      <tr><td>15 Feb 2024</td><td>Dr. Sinta</td><td>Pembersihan Gigi</td></tr>
    </table>
  </div>
`;


// —— HALAMAN STATISTIK ——
const statistikPage = `
  <div class="card full">
    <h2>Statistik Klinik</h2>
    <ul class="listBasic">
      <li>• Pasien Aktif : 128 orang</li>
      <li>• Pemeriksaan bulan ini : 42 kali</li>
      <li>• Penyakit terbanyak : ISPA</li>
    </ul>
  </div>
`;


// —— HALAMAN LAPORAN ——
const laporanPage = `
  <div class="card full">
    <h2>Laporan Klinik</h2>
    <ul class="listBasic">
      <li><a href="#">• Laporan Pemeriksaan.pdf</a></li>
      <li><a href="#">• Ringkasan Kunjungan.pdf</a></li>
      <li><a href="#">• Rekap Pendapatan.pdf</a></li>
    </ul>
  </div>
`;


// —— HALAMAN HARGA ——
const hargaPage = `
  <div class="card full">
    <h2>Daftar Harga Layanan Klinik</h2>
    <table>
      <tr><th>Layanan</th><th>Harga</th></tr>
      <tr><td>Check-up Umum</td><td>Rp 50.000</td></tr>
      <tr><td>Pemeriksaan Gigi</td><td>Rp 70.000</td></tr>
      <tr><td>USG</td><td>Rp 120.000</td></tr>
    </table>
  </div>
`;

// —— HALAMAN PENGATURAN ——
const pengaturanPage = `
  <div class="card full">
    <h2>Pengaturan Akun</h2>
    <p>Nama Pengguna: Meili</p>
    <p>Email: mei114@mail.com</p>
    <button class="btnPrimary">Ubah Password</button>
  </div>
`;


// ================== EVENT KLIK MENU ==================

document.getElementById("menuSchedule").onclick = () => {
  setActive("menuSchedule");
  pageTitle.innerText = "Jadwal";
  pageContent.innerHTML = jadwalPage;
};

document.getElementById("menuEmployees").onclick = () => {
  setActive("menuEmployees");
  pageTitle.innerText = "Pegawai";
  pageContent.innerHTML = pegawaiPage;
};

document.getElementById("menuPatients").onclick = () => {
  setActive("menuPatients");
  pageTitle.innerText = "Pasien";
  pageContent.innerHTML = pasienPage;
  renderTable(); 
};

document.getElementById("menuVisits").onclick = () => {
  setActive("menuVisits");
  pageTitle.innerText = "Kunjungan";
  pageContent.innerHTML = kunjunganPage;
};

document.getElementById("menuStatistics").onclick = () => {
  setActive("menuStatistics");
  pageTitle.innerText = "Statistik";
  pageContent.innerHTML = statistikPage;
};

document.getElementById("menuReports").onclick = () => {
  setActive("menuReports");
  pageTitle.innerText = "Laporan";
  pageContent.innerHTML = laporanPage;
};

document.getElementById("menuPrice").onclick = () => {
  setActive("menuPrice");
  pageTitle.innerText = "Harga";
  pageContent.innerHTML = hargaPage;
};

document.getElementById("menuSettings").onclick = () => {
  setActive("menuSettings");
  pageTitle.innerText = "Pengaturan";
  pageContent.innerHTML = pengaturanPage;
};
