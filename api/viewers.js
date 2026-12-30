// Shared presence for visible station tabs. Requires Upstash Redis REST on Vercel.
module.exports = async function viewers(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método não permitido' });
  }
  const id = req.body && req.body.id;
  if (typeof id !== 'string' || !/^[a-f0-9-]{36}$/i.test(id)) {
    return res.status(400).json({ error: 'Sessão inválida' });
  }
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return res.status(503).json({ error: 'Contador não configurado' });

  const key = 'cyndi:station:visible';
  const now = Date.now();
  const commands = [
    ['ZADD', key, now, id],
    ['ZREMRANGEBYSCORE', key, '-inf', now - 45000],
    ['ZCARD', key],
    ['EXPIRE', key, 120],
  ];
  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'codex' },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error('Falha no contador');
    const results = await response.json();
    if (results.some(item => item.error) || !Number.isInteger(results[2]?.result)) {
      throw new Error('Resposta inválida');
    }
    return res.status(200).json({ count: results[2].result });
  } catch {
    return res.status(503).json({ error: 'Contador indisponível' });
  }
};
