<?php
// =============================================
// testimonials.php – API Testimoni MandaSnackBites
// Letakkan di: MandaSnackBites/api/testimonials.php
// =============================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {

    // GET: ambil semua testimoni yang sudah disetujui (untuk halaman toko)
    // GET?all=1: ambil semua termasuk pending (untuk admin)
    case 'GET':
        if (isset($_GET['all'])) {
            $result = $conn->query("SELECT * FROM testimonials ORDER BY created_at DESC");
        } else {
            $result = $conn->query("SELECT * FROM testimonials WHERE approved = 1 ORDER BY created_at DESC");
        }
        $rows = [];
        while ($row = $result->fetch_assoc()) {
            $rows[] = $row;
        }
        echo json_encode($rows);
        break;

    // POST: customer kirim testimoni baru
    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        if (!$data) {
            http_response_code(400);
            echo json_encode(['error' => 'Data tidak valid']);
            exit;
        }

        $name    = trim($data['name']    ?? '');
        $stars   = (int)($data['stars']  ?? 5);
        $comment = trim($data['comment'] ?? '');

        if (!$name || !$comment) {
            http_response_code(400);
            echo json_encode(['error' => 'Nama dan komentar wajib diisi']);
            exit;
        }

        if ($stars < 1 || $stars > 5) $stars = 5;

        $stmt = $conn->prepare(
            "INSERT INTO testimonials (name, stars, comment, approved, created_at)
             VALUES (?, ?, ?, 0, NOW())"
        );
        $stmt->bind_param("sis", $name, $stars, $comment);

        if ($stmt->execute()) {
            echo json_encode(['message' => 'Testimoni berhasil dikirim, menunggu persetujuan admin']);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Gagal menyimpan: ' . $stmt->error]);
        }
        break;

    // PATCH: admin setujui / tolak testimoni
    case 'PATCH':
        $id = $_GET['id'] ?? null;
        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'Parameter id diperlukan']);
            exit;
        }

        $data = json_decode(file_get_contents('php://input'), true);
        if (!isset($data['approved'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Field approved diperlukan']);
            exit;
        }

        $approved = $data['approved'] ? 1 : 0;
        $stmt = $conn->prepare("UPDATE testimonials SET approved = ? WHERE id = ?");
        $stmt->bind_param("ii", $approved, $id);

        if ($stmt->execute()) {
            echo json_encode(['message' => 'Status testimoni diperbarui']);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Gagal update: ' . $stmt->error]);
        }
        break;

    // DELETE: admin hapus testimoni
    case 'DELETE':
        $id = $_GET['id'] ?? null;
        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'Parameter id diperlukan']);
            exit;
        }
        $stmt = $conn->prepare("DELETE FROM testimonials WHERE id = ?");
        $stmt->bind_param("i", $id);
        $stmt->execute();
        echo json_encode(['message' => 'Testimoni dihapus']);
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method tidak didukung']);
}
