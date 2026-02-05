<?php
include "conexao.php";

$id = intval($_POST['id'] ?? 0);
if($id>0){
    mysqli_query($conn,"UPDATE candidatos SET concluido=1, desconto=1 WHERE id=$id");
}
?>
