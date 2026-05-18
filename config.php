<?php
// ============================================================
// config.php – Konfigurasi Database untuk InfinityFree
// ------------------------------------------------------------
// Ganti nilai di bawah dengan kredensial dari panel InfinityFree:
//   https://app.infinityfree.com → Databases → MySQL Databases
//
//   $host  : MySQL Hostname  (contoh: sql123.infinityfree.com)
//   $user  : MySQL Username  (contoh: if0_12345678)
//   $pass  : MySQL Password  (password yang kamu buat)
//   $db    : Database Name   (contoh: if0_12345678_snackbites)
// ============================================================

$host = "sql123.infinityfree.com";   // ← ganti dengan MySQL Hostname
$user = "if0_XXXXXXXX";              // ← ganti dengan MySQL Username
$pass = "password_kamu";             // ← ganti dengan MySQL Password
$db   = "if0_XXXXXXXX_snackbites";  // ← ganti dengan Database Name

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die(json_encode(["error" => "Koneksi gagal: " . $conn->connect_error]));
}
$conn->set_charset("utf8mb4");
?>