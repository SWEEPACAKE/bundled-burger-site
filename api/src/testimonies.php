<?php
include 'includes/jwt-handler.php';
include 'includes/db.php';

$result = $database->query("SELECT * FROM avis")->fetch_all(MYSQLI_ASSOC);

echo json_encode($result);