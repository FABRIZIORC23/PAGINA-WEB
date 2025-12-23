<?php
require 'db.php';

$id_ruta  = $_POST['ruta'];
$id_grupo = $_POST['grupo'];
$fecha    = $_POST['fecha'];
$cuatris  = $_POST['cuatrimotos'];

$sql = "
    SELECT COALESCE(SUM(cuatrimotos), 0) AS ocupadas
    FROM reservas
    WHERE fecha = :fecha
      AND id_ruta = :ruta
      AND id_grupo = :grupo
      AND estado = 'confirmada'
";

$stmt = $conn->prepare($sql);
$stmt->execute([
    ':fecha' => $fecha,
    ':ruta'  => $id_ruta,
    ':grupo' => $id_grupo
]);

$resultado = $stmt->fetch(PDO::FETCH_ASSOC);
$ocupadas = $resultado['ocupadas'];

$CAPACIDAD_MAXIMA = 10;

if (($ocupadas + $cuatris) <= $CAPACIDAD_MAXIMA) {
    echo json_encode(['disponible' => true]);
} else {
    echo json_encode(['disponible' => false]);
}
