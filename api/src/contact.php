<?php
include 'includes/jwt-handler.php';

use PHPMailer\PHPMailer\PHPMailer;
if(!empty($_POST)) {
  
    include 'includes/db.php';
    
    $mail = new PHPMailer();
    $mail->isSMTP();
    $mail->CharSet = 'UTF-8';
    $mail->Encoding = 'base64';

    // Configuration MailPit
    $mailHost = $config['mailer']['host'];
    $mailPort = (int) $config['mailer']['port'];
    $mailAuth = filter_var($config['mailer']['auth'], FILTER_VALIDATE_BOOLEAN);
    $mailSecure = $config['mailer']['secure']; // Vide pour MailPIT
    
    $mail->Host       = $mailHost;
    $mail->Port       = $mailPort;
    $mail->SMTPAuth   = $mailAuth;
    $mail->SMTPSecure = $mailSecure;

    // Qui envoie
    $mail->setFrom('noreply@burger-special.com', 'Burger spécial');
    $mail->addReplyTo($_POST['email']);
    $mail->addAddress('n.savoca@osengo.fr');
    
    // Contenu
    $mail->Subject = $_POST['name'] . " vous a envoyé un message";
    $mail->Body    = $_POST['message'];
    
    // Envoyer
    $stmt = $database->prepare("INSERT INTO contact (nom, email, message) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $_POST['name'], $_POST['email'], $_POST['message']);

    if($stmt->execute()) {
        echo json_encode(array('error' => false, "mail" => $mail->send()));
    } else {
        echo json_encode(array('error' => true, 'message' => 'Insertion failed'));
    }

} else {
        echo json_encode(array('error' => true, 'message' => 'No data sent'));
}