<?php
/**
 * Copy this file to:
 *   - Local testing:  mail-secrets.local.php (project root, gitignored)
 *   - cPanel prod:    /home/<cpanel-user>/config/mail-secrets.php (OUTSIDE public_html)
 */
return [
    // Get from https://resend.com/api-keys (Send-only permission)
    'RESEND_API_KEY' => 're_xxxxxxxxxxxxxxxxxxxxxxxxx',

    // For local testing without domain verification, use: 'Aspirel Website <onboarding@resend.dev>'
    // For production after DNS verification, use: 'Aspirel Website <noreply@aspireluganda.com>'
    'FROM_EMAIL' => 'Aspirel Website <onboarding@resend.dev>',

    // Recipient inbox (for Resend unverified test mode, must be your Resend account email)
    'TO_EMAIL' => 'your-test-email@gmail.com',

    // Allowed browser Origins
    'ALLOWED_ORIGINS' => [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        // Production: remove localhost above and keep only your live domain:
        // 'https://aspireluganda.com',
        // 'https://www.aspireluganda.com',
    ],

    // Optional: Cloudflare Turnstile Secret Key (leave empty '' to skip locally)
    // Official always-pass test key: '1x0000000000000000000000000000000AA'
    'TURNSTILE_SECRET' => '',

    // IP Rate Limit
    'RATE_LIMIT_MAX' => 5,
    'RATE_LIMIT_WINDOW_SEC' => 600,
];
