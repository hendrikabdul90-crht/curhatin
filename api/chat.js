// api/chat.js
// Serverless function ini jalan di SERVER Vercel, bukan di browser temen-temen lo.
// API key Anthropic disimpen sebagai environment variable (ANTHROPIC_API_KEY),
// jadi gak pernah keliatan/kecuri sama siapapun yang pakai app-nya.

export default async function handler(req, res) {
  // Hanya izinkan POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error('ANTHROPIC_API_KEY belum di-set di environment variables');
    return res.status(500).json({ error: 'Server belum dikonfigurasi (API key hilang)' });
  }

  const { messages, system } = req.body || {};

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages wajib diisi' });
  }

  // Batas sederhana biar gak ada yang nge-spam request gede2 ke API key lo
  if (messages.length > 60) {
    return res.status(400).json({ error: 'Riwayat chat terlalu panjang' });
  }

  try {
    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: system || '',
        messages,
      }),
    });

    const data = await anthropicRes.json();

    if (!anthropicRes.ok) {
      console.error('Anthropic API error:', data);
      return res.status(anthropicRes.status).json({
        error: data?.error?.message || 'Anthropic API error',
      });
    }

    const reply = data?.content?.[0]?.text || '';
    return res.status(200).json({ reply });
  } catch (err) {
    console.error('Proxy error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
