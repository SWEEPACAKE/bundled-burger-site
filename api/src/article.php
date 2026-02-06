<?php
include 'includes/jwt-handler.php';

if(!empty($_GET)) {
  
    include 'includes/db.php';
    
    $stmt = $database->prepare("SELECT * FROM article WHERE id = ?");
    $stmt->bind_param("i", $_GET['id_article']);
    $stmt->execute();
    $resultat = $stmt->get_result()->fetch_assoc();
    
    echo json_encode($resultat);

} else {
    http_response_code(404);
    exit('Article manquant');
}