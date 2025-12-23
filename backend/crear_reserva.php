<?php
require 'db.php';

$ruta        = $_POST['ruta'];
$grupo       = $_POST['grupo'];
$fecha       = $_POST['fecha'];
$cuatrimotos = $_POST['cuatrimotos'];
$personas    = $_POST['personas'];
$nombre      = $_POST['nombre'];
$telefono    = $_POST['telefono'];

/* VALIDACIÓN PERSONAS */
if ($personas > ($cuatrimotos * 2)) {
    echo json_encode(['error' => 'Máximo 2 personas por cuatrimoto']);
    exit;
}

/* CREAR CLIENTE */
$sqlCliente = "
    INSERT INTO clientes (nombre, telefono)
    VALUES (:nombre, :telefono)
    RETURNING id_cliente
";
$stmtCliente = $conn->prepare($sqlCliente);
$stmtCliente->execute([
    ':nombre'   => $nombre,
    ':telefono' => $telefono
]);
$id_cliente = $stmtCliente->fetchColumn();

/* CREAR RESERVA */
$sqlReserva = "
    INSERT INTO reservas
    (id_cliente, id_ruta, id_grupo, fecha, cuatrimotos, personas)
    VALUES
    (:cliente, :ruta, :grupo, :fecha, :cuatris, :personas)
";

$stmtReserva = $conn->prepare($sqlReserva);
$stmtReserva->execute([
    ':cliente'  => $id_cliente,
    ':ruta'     => $ruta,
    ':grupo'    => $grupo,
    ':fecha'    => $fecha,
    ':cuatris'  => $cuatrimotos,
    ':personas' => $personas
]);

echo json_encode(['success' => true]);
