<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate');

function respond(int $status, bool $ok, string $message = ''): never {
    http_response_code($status);
    $out = ['ok' => $ok];
    if ($message !== '') {
        $out['error'] = $message;
    }
    echo json_encode($out, JSON_UNESCAPED_UNICODE);
    exit;
}

function smtpRead($sock): string {
    $data = '';
    while ($line = fgets($sock, 515)) {
        $data .= $line;
        if (isset($line[3]) && $line[3] === ' ') {
            break;
        }
    }
    return $data;
}

function smtpCmd($sock, string $cmd, int $expectedCode): string {
    fwrite($sock, $cmd . "\r\n");
    $resp = smtpRead($sock);
    $code = (int)substr($resp, 0, 3);
    if ($code !== $expectedCode) {
        throw new RuntimeException("SMTP error ({$code}): " . trim($resp));
    }
    return $resp;
}

function sendViaSmtp(
    array $config,
    string $fromEmail,
    string $fromName,
    string $toEmail,
    ?string $replyTo,
    string $subject,
    string $htmlBody,
    array $attachments
): void {
    $host = (string)($config['SMTP_HOST'] ?? '');
    $port = (int)($config['SMTP_PORT'] ?? 465);
    $user = (string)($config['SMTP_USER'] ?? '');
    $pass = str_replace(' ', '', (string)($config['SMTP_PASS'] ?? ''));
    $secure = strtolower((string)($config['SMTP_SECURE'] ?? ($port === 465 ? 'ssl' : 'tls')));

    $remote = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $ctx = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
            'allow_self_signed' => false,
        ],
    ]);

    $sock = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$sock) {
        throw new RuntimeException("SMTP connect failed: {$errstr} ({$errno})");
    }
    stream_set_timeout($sock, 15);

    try {
        $greeting = smtpRead($sock);
        if ((int)substr($greeting, 0, 3) !== 220) {
            throw new RuntimeException('SMTP greeting failed: ' . trim($greeting));
        }

        $ehloHost = preg_replace('/[^a-zA-Z0-9.-]/', '', $_SERVER['SERVER_NAME'] ?? 'localhost') ?: 'localhost';
        smtpCmd($sock, "EHLO {$ehloHost}", 250);

        if ($secure === 'tls') {
            smtpCmd($sock, 'STARTTLS', 220);
            if (!stream_socket_enable_crypto($sock, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) {
                throw new RuntimeException('STARTTLS negotiation failed.');
            }
            smtpCmd($sock, "EHLO {$ehloHost}", 250);
        }

        smtpCmd($sock, 'AUTH LOGIN', 334);
        smtpCmd($sock, base64_encode($user), 334);
        smtpCmd($sock, base64_encode($pass), 235);

        smtpCmd($sock, "MAIL FROM:<{$fromEmail}>", 250);
        smtpCmd($sock, "RCPT TO:<{$toEmail}>", 250);
        smtpCmd($sock, 'DATA', 354);

        $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $safeFromName = '=?UTF-8?B?' . base64_encode($fromName) . '?=';
        $headers = [
            "From: {$safeFromName} <{$fromEmail}>",
            "To: <{$toEmail}>",
            "Subject: {$encodedSubject}",
            'MIME-Version: 1.0',
            'Date: ' . date('r'),
            'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . $ehloHost . '>',
        ];
        if ($replyTo !== null) {
            $headers[] = "Reply-To: <{$replyTo}>";
        }

        if (empty($attachments)) {
            $headers[] = 'Content-Type: text/html; charset=UTF-8';
            $headers[] = 'Content-Transfer-Encoding: base64';
            $message = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($htmlBody));
        } else {
            $boundary = 'bnd_' . bin2hex(random_bytes(12));
            $headers[] = "Content-Type: multipart/mixed; boundary=\"{$boundary}\"";
            $parts = [];
            $parts[] = "--{$boundary}\r\n"
                . "Content-Type: text/html; charset=UTF-8\r\n"
                . "Content-Transfer-Encoding: base64\r\n\r\n"
                . chunk_split(base64_encode($htmlBody));

            foreach ($attachments as $att) {
                $fname = $att['filename'];
                $parts[] = "--{$boundary}\r\n"
                    . "Content-Type: application/octet-stream; name=\"{$fname}\"\r\n"
                    . "Content-Disposition: attachment; filename=\"{$fname}\"\r\n"
                    . "Content-Transfer-Encoding: base64\r\n\r\n"
                    . chunk_split($att['content']);
            }
            $parts[] = "--{$boundary}--";
            $message = implode("\r\n", $headers) . "\r\n\r\n" . implode("\r\n", $parts);
        }

        // Dot-stuff lines starting with '.' per RFC 5321
        $message = preg_replace('/^\./m', '..', str_replace("\r\n.\r\n", "\r\n..\r\n", $message));
        fwrite($sock, $message . "\r\n.\r\n");
        $dataResp = smtpRead($sock);
        if ((int)substr($dataResp, 0, 3) !== 250) {
            throw new RuntimeException('SMTP DATA failed: ' . trim($dataResp));
        }
        @fwrite($sock, "QUIT\r\n");
    } finally {
        fclose($sock);
    }
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, false, 'Method not allowed.');
}

// Load secrets from outside public_html (production) or gitignored local file (dev)
$secretCandidates = [
    dirname($_SERVER['DOCUMENT_ROOT'] ?? '') . '/config/mail-secrets.php',
    dirname(__DIR__, 2) . '/mail-secrets.local.php',
];

$config = null;
foreach ($secretCandidates as $path) {
    if ($path !== '' && is_file($path)) {
        $loaded = require $path;
        if (is_array($loaded)) {
            $config = $loaded;
            break;
        }
    }
}

if (!$config || empty($config['TO_EMAIL']) || empty($config['FROM_EMAIL'])) {
    respond(500, false, 'Mail service is not configured.');
}

// 1. Strict Origin / Referer check
$allowedOrigins = $config['ALLOWED_ORIGINS'] ?? [];
if (!empty($allowedOrigins)) {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin === '' && !empty($_SERVER['HTTP_REFERER'])) {
        $parts = parse_url($_SERVER['HTTP_REFERER']);
        if (!empty($parts['scheme']) && !empty($parts['host'])) {
            $origin = $parts['scheme'] . '://' . $parts['host'] . (isset($parts['port']) ? ':' . $parts['port'] : '');
        }
    }
    if (!in_array($origin, $allowedOrigins, true)) {
        respond(403, false, 'Forbidden origin.');
    }
}

// 2. IP Rate Limiting (max 5 submissions per 10 minutes per IP)
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/aspirel_rl_' . hash('sha256', $ip) . '.json';
$now = time();
$window = (int)($config['RATE_LIMIT_WINDOW_SEC'] ?? 600);
$maxReq = (int)($config['RATE_LIMIT_MAX'] ?? 5);

$fp = @fopen($rateFile, 'c+');
if ($fp) {
    flock($fp, LOCK_EX);
    $raw = stream_get_contents($fp);
    $timestamps = $raw ? json_decode($raw, true) : [];
    if (!is_array($timestamps)) {
        $timestamps = [];
    }
    $timestamps = array_values(array_filter($timestamps, static fn($t) => is_int($t) && ($now - $t) < $window));
    if (count($timestamps) >= $maxReq) {
        flock($fp, LOCK_UN);
        fclose($fp);
        respond(429, false, 'Too many requests. Please wait a few minutes and try again.');
    }
    $timestamps[] = $now;
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($timestamps));
    flock($fp, LOCK_UN);
    fclose($fp);
}

// 3. Parse JSON or multipart/form-data
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
$data = [];
if (stripos($contentType, 'application/json') !== false) {
    $rawBody = file_get_contents('php://input', false, null, 0, 1024 * 1024);
    $decoded = json_decode($rawBody ?: '', true);
    if (!is_array($decoded)) {
        respond(400, false, 'Invalid JSON payload.');
    }
    $data = $decoded;
} else {
    $data = $_POST;
}

// 4. Honeypot check
if (!empty($data['_gotcha']) || !empty($data['website'])) {
    respond(200, true);
}

// 5. Optional Cloudflare Turnstile verification
$turnstileSecret = trim((string)($config['TURNSTILE_SECRET'] ?? ''));
if ($turnstileSecret !== '') {
    $token = trim((string)($data['turnstileToken'] ?? $data['cf-turnstile-response'] ?? ''));
    if ($token === '') {
        respond(400, false, 'Security verification is required.');
    }
    $ch = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_POSTFIELDS => http_build_query([
            'secret' => $turnstileSecret,
            'response' => $token,
            'remoteip' => $ip,
        ]),
    ]);
    $verifyResp = curl_exec($ch);
    curl_close($ch);
    $verifyJson = json_decode($verifyResp ?: '', true);
    if (empty($verifyJson['success'])) {
        respond(403, false, 'Security verification failed. Please try again.');
    }
}

// 6. Sanitize & format fields
$formType = trim(str_replace(["\r", "\n"], ' ', (string)($data['formType'] ?? 'Website Enquiry')));
if ($formType === '') {
    $formType = 'Website Enquiry';
}

$ignoreKeys = ['_gotcha', 'website', 'turnstileToken', 'cf-turnstile-response', 'formType'];
$rowsHtml = '';
$replyTo = null;

foreach ($data as $key => $val) {
    $keyStr = (string)$key;
    if (in_array($keyStr, $ignoreKeys, true)) {
        continue;
    }
    $valStr = is_array($val) ? implode(', ', array_map('strval', $val)) : (string)$val;
    $valStr = trim($valStr);
    if ($valStr === '') {
        continue;
    }

    if ($replyTo === null && stripos($keyStr, 'email') !== false) {
        $candidate = str_replace(["\r", "\n"], '', $valStr);
        if (filter_var($candidate, FILTER_VALIDATE_EMAIL)) {
            $replyTo = $candidate;
        }
    }

    $safeKey = htmlspecialchars($keyStr, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeVal = nl2br(htmlspecialchars($valStr, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'));
    $rowsHtml .= "<tr><td style=\"padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb;vertical-align:top;\">{$safeKey}</td>"
               . "<td style=\"padding:8px 12px;border:1px solid #e5e7eb;vertical-align:top;\">{$safeVal}</td></tr>";
}

if ($rowsHtml === '') {
    respond(400, false, 'No form fields provided.');
}

// 7. Validate attachment if uploaded
$attachments = [];
if (!empty($_FILES['attachment']) && ($_FILES['attachment']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
    $file = $_FILES['attachment'];
    if ($file['error'] !== UPLOAD_ERR_OK) {
        respond(400, false, 'File upload failed.');
    }
    $maxBytes = 5 * 1024 * 1024;
    if (($file['size'] ?? 0) <= 0 || $file['size'] > $maxBytes) {
        respond(400, false, 'Attachment must be under 5 MB.');
    }

    $origName = basename((string)$file['name']);
    $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
    $allowedExts = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'png', 'jpg', 'jpeg', 'webp', 'dwg', 'dxf', 'zip'];
    if (!in_array($ext, $allowedExts, true)) {
        respond(400, false, 'Unsupported attachment file type.');
    }

    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mime = $finfo ? finfo_file($finfo, $file['tmp_name']) : '';
    if ($finfo) {
        finfo_close($finfo);
    }

    $allowedMimes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'text/csv',
        'text/plain',
        'image/png',
        'image/jpeg',
        'image/webp',
        'application/zip',
        'application/acad',
        'application/x-acad',
        'application/dwg',
        'image/vnd.dwg',
        'application/octet-stream',
    ];
    if (!in_array($mime, $allowedMimes, true)) {
        respond(400, false, 'Invalid attachment MIME type.');
    }

    $safeFileName = preg_replace('/[^a-zA-Z0-9._-]/', '_', $origName) ?: ('attachment.' . $ext);
    $attachments[] = [
        'filename' => $safeFileName,
        'content' => base64_encode(file_get_contents($file['tmp_name']) ?: ''),
    ];
}

// 8. Build email & send via configured driver ('smtp' or 'resend')
$safeFormType = htmlspecialchars($formType, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$submittedTime = gmdate('d M Y, H:i') . ' UTC';
$htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#f4f6fb;font-family:Arial,Helvetica,sans-serif;color:#161b2a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f6fb;padding:28px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
          <!-- Gold Top Accent -->
          <tr>
            <td style="height:4px;background-color:#e8c265;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <!-- Branded Navy Header -->
          <tr>
            <td style="background-color:#0f172a;padding:24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="width:38px;height:38px;background-color:#112587;border:2px solid #e8c265;border-radius:8px;text-align:center;vertical-align:middle;font-size:18px;font-weight:bold;color:#e8c265;">
                          A
                        </td>
                        <td style="padding-left:12px;vertical-align:middle;">
                          <div style="font-size:18px;font-weight:bold;color:#ffffff;letter-spacing:0.6px;">ASPIREL UGANDA</div>
                          <div style="font-size:11px;color:#cbd5e1;letter-spacing:0.4px;margin-top:2px;">Software, Industrial Supplies &amp; Corporate Procurement</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;background-color:#e8c265;color:#161b2a;font-size:11px;font-weight:bold;padding:5px 12px;border-radius:999px;text-transform:uppercase;letter-spacing:0.5px;">
                      New Enquiry
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Title & Timestamp -->
          <tr>
            <td style="padding:24px 28px 12px 28px;border-bottom:1px solid #e5e7eb;">
              <h2 style="margin:0;font-size:20px;font-weight:bold;color:#112587;">{$safeFormType}</h2>
              <p style="margin:6px 0 0 0;font-size:12px;color:#64748b;">Received on {$submittedTime}</p>
            </td>
          </tr>
          <!-- Form Fields Table -->
          <tr>
            <td style="padding:20px 28px 24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;line-height:1.5;">
                {$rowsHtml}
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color:#f8fafc;padding:18px 28px;border-top:1px solid #e5e7eb;font-size:12px;color:#64748b;">
              <div style="font-weight:bold;color:#161b2a;margin-bottom:4px;">Aspirel (U) Limited</div>
              <div>Kampala, Uganda &middot; <a href="mailto:info@aspireluganda.com" style="color:#112587;text-decoration:none;">info@aspireluganda.com</a> &middot; +256 782 726 275</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

$subject = "[Aspirel Website] {$formType}";
$driver = strtolower((string)($config['MAIL_DRIVER'] ?? 'resend'));

if ($driver === 'smtp') {
    if (empty($config['SMTP_HOST']) || empty($config['SMTP_USER']) || empty($config['SMTP_PASS'])) {
        respond(500, false, 'SMTP is not configured.');
    }
    try {
        sendViaSmtp(
            $config,
            (string)$config['FROM_EMAIL'],
            (string)($config['FROM_NAME'] ?? 'Aspirel Website'),
            (string)$config['TO_EMAIL'],
            $replyTo,
            $subject,
            $htmlBody,
            $attachments
        );
    } catch (Throwable $e) {
        $isLocal = in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true);
        $msg = $isLocal
            ? 'SMTP error: ' . $e->getMessage()
            : 'Unable to deliver email right now. Please contact info@aspireluganda.com.';
        respond(502, false, $msg);
    }
    respond(200, true);
}

if (empty($config['RESEND_API_KEY'])) {
    respond(500, false, 'Resend API key is not configured.');
}

$fromFormatted = !empty($config['FROM_NAME'])
    ? "{$config['FROM_NAME']} <{$config['FROM_EMAIL']}>"
    : $config['FROM_EMAIL'];

$payload = [
    'from' => $fromFormatted,
    'to' => is_array($config['TO_EMAIL']) ? $config['TO_EMAIL'] : [$config['TO_EMAIL']],
    'subject' => $subject,
    'html' => $htmlBody,
];
if ($replyTo !== null) {
    $payload['reply_to'] = $replyTo;
}
if (!empty($attachments)) {
    $payload['attachments'] = $attachments;
}

$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 15,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $config['RESEND_API_KEY'],
        'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
]);

$resendResp = curl_exec($ch);
$httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlErr = curl_error($ch);
curl_close($ch);

if ($curlErr !== '' || $httpCode < 200 || $httpCode >= 300) {
    respond(502, false, 'Unable to deliver email right now. Please contact info@aspireluganda.com.');
}

respond(200, true);
