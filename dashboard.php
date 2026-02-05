<?php
include "conexao.php";

// Consulta todos os candidatos
$query = "SELECT * FROM candidatos ORDER BY data_registo DESC";
$result = mysqli_query($conn, $query);

if (!$result) {
    die("Erro ao consultar candidatos: " . mysqli_error($conn));
}
?>
<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <title>Dashboard Quiz Kilisa</title>
    <link rel="stylesheet" href="style.css">
    <style>
        table { border-collapse: collapse; width: 100%; margin: 20px 0; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: center; }
        th { background: #007bff; color: #fff; }
        tr:nth-child(even){background-color: #f2f2f2;}
        h1 { text-align: center; margin-top: 20px; }
    </style>
</head>
<body>

<h1>Dashboard – Quiz Kilisa</h1>

<table>
    <tr>
        <th>ID</th>
        <th>Nome</th>
        <th>Telefone</th>
        <th>Nível Atual</th>
        <th>Vidas</th>
        <th>Concluído</th>
        <th>Desconto</th>
        <th>Data de Registo</th>
    </tr>

    <?php while ($row = mysqli_fetch_assoc($result)) : ?>
    <tr>
        <td><?= $row['id'] ?></td>
        <td><?= htmlspecialchars($row['nome']) ?></td>
        <td><?= htmlspecialchars($row['telefone']) ?></td>
        <td><?= $row['nivel_atual'] ?></td>
        <td><?= $row['vidas'] ?></td>
        <td><?= $row['concluido'] ? 'Sim' : 'Não' ?></td>
        <td><?= $row['desconto'] ? 'Sim' : 'Não' ?></td>
        <td><?= $row['data_registo'] ?></td>
    </tr>
    <?php endwhile; ?>
<script>"script.js"</script>
</table>

</body>
</html>
