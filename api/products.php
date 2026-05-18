<?php
// =============================================
// products.php – API Produk MandaSnackBites
// Letakkan di: MandaSnackBites/api/products.php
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

    // ── GET: ambil semua produk ──────────────────
    case 'GET':
        $result = $conn->query("SELECT * FROM products ORDER BY id ASC");
        $products = [];
        while ($row = $result->fetch_assoc()) {
            $row['flavors'] = json_decode($row['flavors'], true) ?: [];
            $products[] = $row;
        }
        echo json_encode($products);
        break;

    // ── POST: tambah produk baru ─────────────────
    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        if (!$data || empty($data['name']) || empty($data['category'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Data tidak valid']);
            exit;
        }

        $flavorsJson = json_encode($data['flavors'] ?? []);
        $stmt = $conn->prepare(
            "INSERT INTO products (name, category, img, badge, flavors) VALUES (?, ?, ?, ?, ?)"
        );
        $stmt->bind_param(
            "sssss",
            $data['name'],
            $data['category'],
            $data['img'],
            $data['badge'],
            $flavorsJson
        );

        if ($stmt->execute()) {
            echo json_encode(['message' => 'Produk berhasil ditambahkan', 'id' => $conn->insert_id]);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Gagal menyimpan produk']);
        }
        break;

    // ── PATCH: update stok flavor ────────────────
    // admin.js kirim: PATCH api/products.php?id=3 + body { flavor_id: 0, stock: 99 }
    case 'PATCH':
        $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'Parameter id diperlukan di query string']);
            exit;
        }

        $data = json_decode(file_get_contents('php://input'), true);
        if (!$data || !isset($data['flavor_id']) || !isset($data['stock'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Field "flavor_id" dan "stock" diperlukan']);
            exit;
        }

        $flavorIndex = (int)$data['flavor_id'];
        $newStock    = max(0, (int)$data['stock']);

        // Ambil data produk saat ini
        $stmt = $conn->prepare("SELECT flavors FROM products WHERE id = ?");
        if (!$stmt) {
            http_response_code(500);
            echo json_encode(['error' => 'Prepare gagal: ' . $conn->error]);
            exit;
        }
        $stmt->bind_param("i", $id);
        $stmt->execute();
        $result  = $stmt->get_result();
        $product = $result->fetch_assoc();

        if (!$product) {
            http_response_code(404);
            echo json_encode(['error' => "Produk ID $id tidak ditemukan"]);
            exit;
        }

        $flavors = json_decode($product['flavors'], true) ?: [];

        if (!isset($flavors[$flavorIndex])) {
            http_response_code(404);
            echo json_encode(['error' => "Index rasa $flavorIndex tidak ditemukan"]);
            exit;
        }

        // Update stok pada index yang tepat
        $flavors[$flavorIndex]['stock'] = $newStock;

        $flavorsJson = json_encode(array_values($flavors));
        $stmt2 = $conn->prepare("UPDATE products SET flavors = ? WHERE id = ?");
        if (!$stmt2) {
            http_response_code(500);
            echo json_encode(['error' => 'Prepare gagal: ' . $conn->error]);
            exit;
        }
        $stmt2->bind_param("si", $flavorsJson, $id);

        if ($stmt2->execute()) {
            echo json_encode(['message' => 'Stok berhasil diperbarui', 'id' => $id, 'flavor_index' => $flavorIndex, 'stock' => $newStock]);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Gagal update stok: ' . $stmt2->error]);
        }
        break;

    // ── DELETE: hapus produk by id ───────────────
    case 'DELETE':
        if (isset($_GET['id'])) {
            $id = (int) $_GET['id'];
            $stmt = $conn->prepare("DELETE FROM products WHERE id = ?");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            echo json_encode(['message' => "Produk ID $id dihapus"]);
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Parameter id diperlukan']);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method tidak didukung']);
}