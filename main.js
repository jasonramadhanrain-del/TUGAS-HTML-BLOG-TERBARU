let angka = 0;

const nomor = document.getElementById("nomor");
const tambah = document.getElementById("tambah");
const kurang = document.getElementById("kurang");
const status = document.getElementById("status");
const gif = document.getElementById("gif");

function updateDisplay() {

    nomor.textContent = angka;

    gif.classList.remove("opacity-0");

    if (angka === 0) {
        status.textContent = "Belum ada pesanan.";
        gif.src = "https://media.tenor.com/bW7j7.gif";
    } 
    else if (angka < 10) {
        status.textContent = "Pesanan masih aman.";
        gif.src = "https://media.tenor.com/qKgUZlGF9so.gif";
    } 
    else if (angka < 20) {
        status.textContent = "Pesanan mulai ramai";
        gif.src = "https://media.tenor.com/llhmd5JcfsJ.gif";
    } 
    else {
        status.textContent = "LIMIT HAMPIR HABIS";
        gif.src = "https://media.tenor.com/mYQzWaNmKTk.gif";
    }

    setTimeout(() => {
        gif.classList.add("opacity-0");
    }, 2000);
}