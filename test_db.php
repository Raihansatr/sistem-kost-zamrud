<?php
require_once __DIR__ . '/config/koneksi.php';

$kamar = $pdo->query("SELECT COUNT(*) AS total FROM kamar")->fetch();
echo "Koneksi berhasil! Total kamar di database: " . $kamar['total'];
