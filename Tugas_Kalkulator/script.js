// Kalkulator sederhana menggunakan jQuery
$(document).ready(function () {

    var angkaSekarang = "0";     // angka yang sedang diketik / ditampilkan
    var angkaSebelumnya = null;  // angka pertama sebelum operator
    var operator = null;         // operator yang dipilih (+, -, *, /)
    var ekspresi = "";           // teks kecil di atas layar
    var mulaiBaru = false;       // true = angka berikutnya mengganti tampilan

    // Menampilkan data ke layar
    function tampilkan() {
        $("#hasil").text(angkaSekarang);
        $("#ekspresi").text(ekspresi);
    }

    // Mengembalikan simbol operator untuk ditampilkan
    function simbol(op) {
        if (op === "*") return "×";
        if (op === "/") return "÷";
        if (op === "-") return "−";
        return "+";
    }

    // Menghitung dua angka; mengembalikan null jika dibagi nol
    function hitung(a, op, b) {
        if (op === "+") return a + b;
        if (op === "-") return a - b;
        if (op === "*") return a * b;
        if (op === "/") return (b === 0) ? null : a / b;
    }

    // Membulatkan hasil agar tidak muncul 0.30000000000000004
    function rapikan(angka) {
        return String(parseFloat(angka.toFixed(10)));
    }

    // Mengembalikan kalkulator ke keadaan awal
    function resetSemua() {
        angkaSekarang = "0";
        angkaSebelumnya = null;
        operator = null;
        ekspresi = "";
        mulaiBaru = false;
        tampilkan();
    }

    // Pesan jika pembagian dengan nol
    function galat() {
        resetSemua();
        $("#hasil").text("Tidak bisa dibagi 0");
    }

    // Tombol angka 0-9
    $(".angka").click(function () {
        var digit = $(this).text();
        if (mulaiBaru) {
            angkaSekarang = digit;
            mulaiBaru = false;
            if (operator === null) {
                ekspresi = "";   // mulai perhitungan baru setelah tombol =
            }
        } else if (angkaSekarang === "0") {
            angkaSekarang = digit;
        } else if (angkaSekarang.length < 15) {
            angkaSekarang += digit;
        }
        tampilkan();
    });

    // Tombol titik desimal
    $("#titik").click(function () {
        if (mulaiBaru) {
            angkaSekarang = "0";
            mulaiBaru = false;
            if (operator === null) {
                ekspresi = "";
            }
        }
        if (angkaSekarang.indexOf(".") === -1) {
            angkaSekarang += ".";
        }
        tampilkan();
    });

    // Tombol operator + - × ÷
    $(".operator").click(function () {
        var op = $(this).attr("data-operator");

        // Jika sudah ada operator dan angka kedua sudah diketik, hitung dulu
        if (operator !== null && !mulaiBaru) {
            var hasil = hitung(angkaSebelumnya, operator, parseFloat(angkaSekarang));
            if (hasil === null) {
                galat();
                return;
            }
            angkaSekarang = rapikan(hasil);
        }

        angkaSebelumnya = parseFloat(angkaSekarang);
        operator = op;
        mulaiBaru = true;
        ekspresi = angkaSekarang + " " + simbol(op);
        tampilkan();
    });

    // Tombol sama dengan
    $("#sama").click(function () {
        if (operator === null) {
            return;
        }
        var angkaKedua = parseFloat(angkaSekarang);
        var hasil = hitung(angkaSebelumnya, operator, angkaKedua);
        if (hasil === null) {
            galat();
            return;
        }
        ekspresi = angkaSebelumnya + " " + simbol(operator) + " " + angkaSekarang + " =";
        angkaSekarang = rapikan(hasil);
        operator = null;
        angkaSebelumnya = null;
        mulaiBaru = true;
        tampilkan();
    });

    // Tombol C: hapus semuanya
    $("#hapus-semua").click(function () {
        resetSemua();
    });

    // Tombol hapus satu karakter
    $("#hapus").click(function () {
        if (mulaiBaru) {
            return;
        }
        if (angkaSekarang.length <= 1 ||
            (angkaSekarang.length === 2 && angkaSekarang.charAt(0) === "-")) {
            angkaSekarang = "0";
        } else {
            angkaSekarang = angkaSekarang.slice(0, -1);
        }
        tampilkan();
    });

});
