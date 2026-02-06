<?php
include 'includes/jwt-handler.php';

if(!empty($_POST)) {
  
    include 'includes/db.php';

    $stmt = $database->prepare("INSERT INTO newsletter (email) VALUES (?)");
    $stmt->bind_param("s", $_POST['email']);

    if($stmt->execute()) {
        echo json_encode(array('error' => false));
    } else {
        echo json_encode(array('error' => true, 'message' => 'Insertion failed'));
    }

} else {
        echo json_encode(array('error' => true, 'message' => 'No data sent'));
}