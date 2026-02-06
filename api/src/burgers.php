<?php
include 'includes/jwt-handler.php';
include 'includes/db.php';

$result = $database->query("SELECT * FROM burger ORDER BY id DESC")->fetch_all(MYSQLI_ASSOC);

echo json_encode($result);