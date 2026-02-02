const prompt = require("prompt-sync")({ sigint: true });

let destinasi = prompt("Masukkan destinasi perjalanan: ").trim();

let jarakKmInput = prompt("Masukkan jarak perjalanan (km): ").trim();
let jarakKm = Number(jarakKmInput);

let kecepatanInput = prompt("Masukkan kecepatan perjalanan (km/jam): ").trim();
let kecepatan = Number(kecepatanInput);

if (!destinasi) {
  console.log("Destinasi tidak boleh kosong.");
} else if (!Number.isFinite(jarakKm) || jarakKm <= 0) {
  console.log("Jarak harus berupa angka > 0.");
} else if (!Number.isFinite(kecepatan) || kecepatan <= 0) {
  console.log("Kecepatan harus berupa angka > 0.");
} else {
  let totalWaktu = jarakKm / kecepatan;
  let totalWaktuRapi = totalWaktu.toFixed(2);

  console.log(
    `Waktu perjalanan yang akan kamu tempuh ke ${destinasi} adalah ${totalWaktuRapi} jam`
  );
}
