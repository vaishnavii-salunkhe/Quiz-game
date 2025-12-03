<?php
include("db.php");

$username = $_POST['username'];
$name = $_POST['name'];
$password = password_hash($_POST['password'], PASSWORD_DEFAULT);

$sql = "INSERT INTO users (username, name, password) VALUES (?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $username, $name, $password);

if ($stmt->execute()) {
    // Redirect to index.html after successful signup
    header("Location:Homepage.html");
    exit();
} else {
    echo "Error: " . $stmt->error;
}

$conn->close();
?>
