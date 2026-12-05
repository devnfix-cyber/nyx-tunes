export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { paymentId, txid } = req.body || {};
  if (!paymentId || !txid) return res.status(400).json({ error: 'paymentId and txid required' });
  const key = process.env.PI_API_KEY;
  if (!key) return res.status(500).json({ error: 'PI_API_KEY not configured' });
  const r = await fetch(`https://api.minepi.com/v2/payments/${encodeURIComponent(paymentId)}/complete`, {
    method: 'POST',
    headers: { Authorization: `Key ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ txid })
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) return res.status(r.status).json({ error: 'Pi complete failed', detail: data });
  return res.status(200).json({ ok: true, payment: data });
}
