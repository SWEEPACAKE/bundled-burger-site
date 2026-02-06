<?php
require 'includes/jwt-handler.php';
require 'includes/db.php';


$result = $database->query("SELECT * FROM categorie")->fetch_all(MYSQLI_ASSOC);

echo json_encode($result);