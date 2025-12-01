<?php
// Engedélyezzük a fetch-t más portokról (CORS)
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); 


// JSON-ként küldjük vissza
echo json_encode(["data" => $sampleData]);
