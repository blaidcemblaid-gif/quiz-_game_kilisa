<?php
include "conexao.php";

$nome = trim($_POST['nome'] ?? '');
$telefone = trim($_POST['telefone'] ?? '');

if(!$nome) exit("ERRO: Nome obrigatório");

$verifica = mysqli_query($conn, "SELECT id FROM candidatos WHERE nome='$nome' AND concluido=1");
if(mysqli_num_rows($verifica) > 0) exit("JA_CONCLUIDO");

mysqli_query($conn, "INSERT INTO candidatos (nome, telefone) VALUES ('$nome','$telefone')");
echo mysqli_insert_id($conn);
?>
