<?php
include "conexao.php";

$id = intval($_POST['id'] ?? 0);
$nivel = intval($_POST['nivel'] ?? 1);
$vidas = intval($_POST['vidas'] ?? 3);

if($id>0){
    mysqli_query($conn,"UPDATE candidatos SET nivel_atual=$nivel, vidas=$vidas WHERE id=$id");
}
?>
