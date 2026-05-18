<?php
// =============================================
// orders.php – API Pesanan MandaSnackBites
// Letakkan di: MandaSnackBites/api/orders.php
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

    case 'GET':
        $result = $conn->query("SELECT * FROM orders ORDER BY id DESC");
        $orders = [];
        while ($row = $result->fetch_assoc()) {
            $row['items'] = json_decode($row['items'], true) ?: [];
            $orders[] = $row;
        }
        echo json_encode($orders);
        break;

    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);

        if (!$data) {
            http_response_code(400);
            echo json_encode(['error' => 'Data tidak valid']);
            exit;
        }

        $id      = $data['id']      ?? '';
        $name    = $data['name']    ?? '';
        $phone   = $data['phone']   ?? '';
        $address = $data['address'] ?? '';
        $payment = $data['payment'] ?? '';
        $items   = json_encode($data['items'] ?? []);
        $total   = (float)($data['total'] ?? 0);
        $disc    = (float)($data['disc']  ?? 0);
        $note    = $data['note']    ?? '';
        $date    = $data['date']    ?? date('d/m/Y, H:i:s');
        $bukti   = $data['bukti_bayar'] ?? '';

        $stmt = $conn->prepare(
            "INSERT INTO orders (id, name, phone, address, payment, items, total, disc, note, date, bukti_bayar)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        );

        $totalStr = (string)$total;
        $discStr  = (string)$disc;

        $stmt->bind_param("sssssssssss",
            $id, $name, $phone, $address,
            $payment, $items, $totalStr, $discStr,
            $note, $date, $bukti
        );

        if ($stmt->execute()) {
            echo json_encode(['message' => 'Pesanan disimpan', 'id' => $id]);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Gagal menyimpan: ' . $stmt->error]);
        }
        break;

    // ── PATCH: update status pembayaran ─────────
    // admin.js kirim: PATCH api/orders.php?id=SB-xxx  + body { paid: 0|1 }
    case 'PATCH':
        // id diambil dari query string (sesuai cara admin.js memanggil)
        $id = $_GET['id'] ?? null;
        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'Parameter id diperlukan di query string']);
            exit;
        }

        $data = json_decode(file_get_contents('php://input'), true);
        if (!$data || !array_key_exists('paid', $data)) {
            http_response_code(400);
            echo json_encode(['error' => 'Field "paid" diperlukan di body']);
            exit;
        }

        $paidVal = $data['paid'] ? 1 : 0;
        $paidStr = (string)$paidVal;

        $stmt = $conn->prepare("UPDATE orders SET paid = ? WHERE id = ?");
        if (!$stmt) {
            http_response_code(500);
            echo json_encode(['error' => 'Prepare gagal: ' . $conn->error]);
            exit;
        }

        $stmt->bind_param("ss", $paidStr, $id);

        if ($stmt->execute()) {
            echo json_encode(['message' => 'Status pembayaran diperbarui', 'id' => $id, 'paid' => $paidVal]);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Gagal update: ' . $stmt->error]);
        }
        break;

    case 'DELETE':
        if (isset($_GET['all'])) {
            $conn->query("DELETE FROM orders");
            echo json_encode(['message' => 'Semua pesanan dihapus']);
        } elseif (isset($_GET['id'])) {
            $id = $_GET['id'];
            $stmt = $conn->prepare("DELETE FROM orders WHERE id = ?");
            $stmt->bind_param("s", $id);
            $stmt->execute();
            echo json_encode(['message' => "Pesanan $id dihapus"]);
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Parameter diperlukan']);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method tidak didukung']);
}