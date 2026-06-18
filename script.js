function tutupModal() {
document.getElementById("welcomeModal").style.display = "none";
}

function infoPrivate() {

document.getElementById("infoModal")
.classList.remove("hidden");

document.getElementById("modalTitle")
.innerHTML = "👤 Kaiwa Private";

document.getElementById("modalContent")
.innerHTML = `
<p>💴 Rp55.000 / sesi</p>
<p>⏰ 30 Menit</p>
<p>✅ Fokus 1 lawan 1</p>
<p>✅ Materi sesuai kebutuhan</p>
<p>✅ Koreksi langsung</p>
<p>✅ Progress lebih cepat</p>
<p>✅ Cocok untuk Kaiwa Pemula</p>
<p>✅ Cocok untuk Persiapan Mensetsu</p>
`;

}

function infoSharing() {

document.getElementById("infoModal")
.classList.remove("hidden");

document.getElementById("modalTitle")
.innerHTML = "👥 Kaiwa Sharing";

document.getElementById("modalContent")
.innerHTML = `
<p>💴 Rp45.000 / orang</p>
<p>⏰ 30 Menit</p>
<p>👥 Minimal 3 Orang</p>
<p>✅ Lebih banyak lawan bicara</p>
<p>✅ Suasana lebih seru</p>
<p>✅ Meningkatkan percaya diri</p>
<p>✅ Group berdasarkan tujuan belajar</p>
<p>🌱 Kaiwa Pemula</p>
<p>💼 Persiapan Mensetsu</p>
`;

}

function closeInfoModal() {

document.getElementById("infoModal")
.classList.add("hidden");

}

function kirimWA() {

let nama =
document.getElementById("nama").value;

let umur =
document.getElementById("umur").value;

let wa =
document.getElementById("wa").value;

let email =
document.getElementById("email").value;

let level =
document.getElementById("level").value;

let kelas =
document.getElementById("kelas").value;

let tujuan =
document.getElementById("tujuan").value;

if (
nama === "" ||
umur === "" ||
wa === "" ||
email === ""
) {
alert("Mohon lengkapi data terlebih dahulu.");
return;
}

let pesan =
`Halo ナクシ先生

Saya ingin mendaftar kelas.

Nama: ${nama}
Umur: ${umur}
WhatsApp: ${wa}
Email: ${email}

Level: ${level}
Kelas: ${kelas}
Tujuan: ${tujuan}`;

window.open(
"https://wa.me/6285794336354?text=" +
encodeURIComponent(pesan),
"_blank"
);

}
function bukaPendaftaran(){

document.getElementById("formModal")
.classList.remove("hidden");

}

function closeFormModal(){

document.getElementById("formModal")
.classList.add("hidden");

}