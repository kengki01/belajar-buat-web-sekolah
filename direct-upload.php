<?php
// direct-upload.php
// File untuk upload foto langsung dari program eksternal

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON input']);
    exit;
}

// Validate required fields
$required_fields = ['category', 'title', 'image_data'];
foreach ($required_fields as $field) {
    if (!isset($input[$field]) || empty($input[$field])) {
        http_response_code(400);
        echo json_encode(['error' => "Missing required field: $field"]);
        exit;
    }
}

$category = $input['category'];
$title = $input['title'];
$description = $input['description'] ?? '';
$image_data = $input['image_data'];

// Validate category
$allowed_categories = ['gallery', 'facilities', 'achievements', 'main'];
if (!in_array($category, $allowed_categories)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid category']);
    exit;
}

// Process base64 image data
if (strpos($image_data, 'data:image/') === 0) {
    // Remove data URL prefix
    $image_data = substr($image_data, strpos($image_data, ',') + 1);
}

// Decode base64 image
$image_data = base64_decode($image_data);
if ($image_data === false) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid image data']);
    exit;
}

// Validate image size (5MB)
if (strlen($image_data) > 5 * 1024 * 1024) {
    http_response_code(400);
    echo json_encode(['error' => 'Image too large. Maximum 5MB']);
    exit;
}

// Create uploads directory if it doesn't exist
$uploadDir = 'images/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// Generate unique filename
$extension = 'jpg'; // Default to jpg
$filename = $category . '-' . time() . '-' . uniqid() . '.' . $extension;
$filepath = $uploadDir . $filename;

// Save image file
if (file_put_contents($filepath, $image_data) === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to save image']);
    exit;
}

// Update photo data JSON file
$photoDataFile = 'photo-data.json';
$photoData = [];

// Load existing data if file exists
if (file_exists($photoDataFile)) {
    $existingData = file_get_contents($photoDataFile);
    if ($existingData) {
        $photoData = json_decode($existingData, true) ?: [];
    }
}

// Initialize categories if not exist
if (!isset($photoData[$category])) {
    $photoData[$category] = [];
}

// Add new photo
$newPhoto = [
    'id' => time(),
    'src' => $filepath,
    'alt' => $title,
    'title' => $title,
    'description' => $description
];

$photoData[$category][] = $newPhoto;

// Save updated data
if (file_put_contents($photoDataFile, json_encode($photoData, JSON_PRETTY_PRINT)) === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to save photo data']);
    exit;
}

// Return success response
echo json_encode([
    'success' => true,
    'message' => 'Photo uploaded successfully',
    'photo' => $newPhoto,
    'filename' => $filename,
    'url' => $filepath
]);
?>
