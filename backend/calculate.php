<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *"); // Allow frontend access
header("Access-Control-Allow-Methods: POST");

$data = json_decode(file_get_contents("php://input"), true);

$expression = $data["expression"] ?? "";

if (!$expression) {
    echo json_encode(["error" => "No input"]);
    exit;
}

try {
    // Security: Only allow numbers and math symbols
    if (!preg_match('/^[0-9+\-.*\/()% ]+$/', $expression)) {
        throw new Exception("Invalid expression!");
    }

    // Evaluate math expression
    $result = eval("return $expression;");

    echo json_encode([
        "result" => $result
    ]);

} catch (Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
