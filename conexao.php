<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "quiz_kilisa";

$conn = mysqli_connect($host, $user, $pass, $db);

if (!$conn) {
    die("Erro de conexão");
}
?>
