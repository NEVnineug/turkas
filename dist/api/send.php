<?php
// Обробник форми заявки на консультацію. Надсилає лист на пошту адвоката.
// Потребує хостинг з PHP та налаштованою функцією mail().
header('Content-Type: application/json; charset=utf-8');

const TO = 'oksana.turkas@gmail.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'method']);
    exit;
}

$in = $_POST;
if (empty($in)) {
    $json = json_decode(file_get_contents('php://input'), true);
    if (is_array($json)) $in = $json;
}

$clean = function ($v, $max) {
    $v = trim(strip_tags((string)($v ?? '')));
    $v = str_replace(["\r", "\n"], ' ', mb_substr($v, 0, $max));
    return $v;
};

// Honeypot — боти заповнюють приховане поле
if (!empty($in['website'])) { echo json_encode(['ok' => true]); exit; }

$name    = $clean($in['name'] ?? '', 80);
$phone   = $clean($in['phone'] ?? '', 20);
$email   = $clean($in['email'] ?? '', 120);
$service = $clean($in['service'] ?? '', 160);
$message = trim(strip_tags(mb_substr((string)($in['message'] ?? ''), 0, 2000)));

$digits = preg_replace('/\D+/', '', $phone);
if (mb_strlen($name) < 2 || strlen($digits) < 9 || ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL))) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'validation']);
    exit;
}

$subject = '=?UTF-8?B?' . base64_encode('Заявка на консультацію з сайту turkas.com.ua') . '?=';
$body  = "Ім'я: $name\nТелефон: $phone\n";
$body .= $email !== '' ? "Email: $email\n" : '';
$body .= $service !== '' ? "Сторінка/послуга: $service\n" : '';
$body .= "\nПовідомлення:\n" . ($message !== '' ? $message : '—') . "\n";

$headers  = "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n";
$headers .= 'From: turkas.com.ua <no-reply@' . ($_SERVER['SERVER_NAME'] ?? 'turkas.com.ua') . ">\r\n";
if ($email !== '') $headers .= "Reply-To: $email\r\n";

$ok = @mail(TO, $subject, $body, $headers);
http_response_code($ok ? 200 : 500);
echo json_encode(['ok' => (bool)$ok]);
